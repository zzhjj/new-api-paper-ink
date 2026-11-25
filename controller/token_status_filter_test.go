package controller

import (
	"net/http"
	"testing"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/model"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestSearchTokensEffectiveStatus(t *testing.T) {
	db := setupTokenControllerTestDB(t)
	tokens := []model.Token{
		{Id: 1, UserId: 1, Name: "prod-old", Key: "test-key-old", Status: 1, ExpiredTime: 1, RemainQuota: 0},
		{Id: 2, UserId: 1, Name: "prod-paused", Key: "test-key-paused", Status: 2, ExpiredTime: 1},
		{Id: 3, UserId: 1, Name: "prod-used", Key: "test-key-used", Status: 1, ExpiredTime: -1, RemainQuota: -1},
		{Id: 4, UserId: 1, Name: "prod-renewed", Key: "test-key-renewed", Status: 3, ExpiredTime: -1, UnlimitedQuota: true},
		{Id: 5, UserId: 1, Name: "prod-refilled", Key: "test-key-refilled", Status: 4, ExpiredTime: 1, RemainQuota: 100},
		{Id: 6, UserId: 1, Name: "prod-live", Key: "test-key-live", Status: 1, ExpiredTime: -1, UnlimitedQuota: true},
		{Id: 7, UserId: 2, Name: "prod-other", Key: "test-key-other", Status: 3},
		{Id: 8, UserId: 1, Name: "dev-expired", Key: "test-key-dev", Status: 3},
		{Id: 9, UserId: 1, Name: "prod-removed", Key: "test-key-removed", Status: 3},
	}
	require.NoError(t, db.Create(&tokens).Error)
	require.NoError(t, db.Delete(&tokens[8]).Error)

	for _, tc := range []struct {
		query string
		total int
		ids   []int
	}{
		{"status=1", 1, []int{6}},
		{"status=2", 1, []int{2}},
		{"status=4", 2, []int{5, 3}},
		{"status=3&keyword=prod%25&size=1&p=1", 2, []int{4}},
		{"status=3&keyword=prod%25&size=1&p=2", 2, []int{1}},
		{"status=3&keyword=prod%25&size=1&p=3", 2, []int{}},
		{"status=3&status=4", 5, []int{8, 5, 4, 3, 1}},
		{"keyword=prod%25", 6, []int{6, 5, 4, 3, 2, 1}},
	} {
		t.Run(tc.query, func(t *testing.T) {
			ctx, rec := newAuthenticatedContext(t, http.MethodGet, "/api/token/search?"+tc.query, nil, 1)
			SearchTokens(ctx)
			resp := decodeAPIResponse(t, rec)
			require.True(t, resp.Success, resp.Message)
			var page struct {
				Items []tokenResponseItem `json:"items"`
				Total int                 `json:"total"`
			}
			require.NoError(t, common.Unmarshal(resp.Data, &page))
			assert.Equal(t, tc.total, page.Total)
			ids := make([]int, 0, len(page.Items))
			for _, item := range page.Items {
				ids = append(ids, item.ID)
				original := tokens[item.ID-1]
				assert.Equal(t, original.GetMaskedKey(), item.Key)
				assert.Equal(t, original.Status, item.Status, "filtering must not rewrite the persisted status")
			}
			assert.Equal(t, tc.ids, ids)
		})
	}
}

func TestSearchTokensRejectsUnknownStatus(t *testing.T) {
	ctx, rec := newAuthenticatedContext(t, http.MethodGet, "/api/token/search?status=99", nil, 1)
	SearchTokens(ctx)
	assert.False(t, decodeAPIResponse(t, rec).Success)
}
