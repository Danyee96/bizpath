<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InAppNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InAppNotificationController extends Controller
{
    /**
     * GET /api/notifications — inbox (all non-archived) | archived + unread_count.
     *
     * @query scope inbox|archived — legacy `general` is treated like inbox (merged into inbox feed).
     */
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $scope = $request->query('scope', 'inbox'); // inbox | archived

        $base = InAppNotification::query()->where('user_id', $user->id);

        $query = clone $base;
        if ($scope === 'archived') {
            $query->whereNotNull('archived_at');
        } else {
            // Inbox = everything not archived (both inbox + general segments from notifier).
            $query->whereNull('archived_at');
        }

        $items = $query->with(['actor:id,first_name,last_name,email'])
            ->orderByDesc('created_at')
            ->limit(80)
            ->get()
            ->map(fn (InAppNotification $n) => $this->transform($n));

        $unread = (clone $base)->whereNull('archived_at')->whereNull('read_at')->count();

        return response()->json([
            'success' => true,
            'data' => [
                'items' => $items,
                'unread_count' => $unread,
                'scope' => $scope,
            ],
        ]);
    }

    /** GET /api/notifications/summary — lightweight unread badge */
    public function summary(Request $request): JsonResponse
    {
        $user = $request->user();
        $unread = InAppNotification::query()
            ->where('user_id', $user->id)
            ->whereNull('archived_at')
            ->whereNull('read_at')
            ->count();

        return response()->json([
            'success' => true,
            'data' => ['unread_count' => $unread],
        ]);
    }

    public function markRead(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $n = InAppNotification::query()->where('user_id', $user->id)->whereKey($id)->firstOrFail();
        if ($n->read_at === null) {
            $n->update(['read_at' => now()]);
        }

        return response()->json(['success' => true, 'message' => 'Marked as read']);
    }

    public function markAllRead(Request $request): JsonResponse
    {
        $user = $request->user();
        InAppNotification::query()
            ->where('user_id', $user->id)
            ->whereNull('archived_at')
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        return response()->json(['success' => true, 'message' => 'All notifications marked as read']);
    }

    public function archive(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $n = InAppNotification::query()->where('user_id', $user->id)->whereKey($id)->firstOrFail();
        $n->update([
            'archived_at' => now(),
            'read_at' => $n->read_at ?? now(),
        ]);

        return response()->json(['success' => true, 'message' => 'Archived']);
    }

    /** @return array<string, mixed> */
    private function transform(InAppNotification $n): array
    {
        $actorName = $n->actor
            ? trim(($n->actor->first_name ?? '').' '.($n->actor->last_name ?? '')) ?: ($n->actor->email ?? '')
            : 'System';

        return [
            'id' => $n->id,
            'event_type' => $n->event_type,
            'title' => $n->title,
            'message' => $n->body,
            'desc' => $n->body,
            'name' => $actorName,
            'time' => optional($n->created_at)?->diffForHumans(),
            'created_at' => optional($n->created_at)?->toIso8601String(),
            'read_at' => optional($n->read_at)?->toIso8601String(),
            'segment' => $n->segment,
            'meta' => $n->meta ?? [],
            'severity' => $this->severityForEvent($n->event_type),
        ];
    }

    private function severityForEvent(string $eventType): string
    {
        if (str_contains($eventType, 'rejected')) {
            return 'danger';
        }
        if (str_contains($eventType, 'pending')) {
            return 'warn';
        }
        if (str_contains($eventType, 'approved')) {
            return 'success';
        }
        if (str_contains($eventType, 'deleted')) {
            return 'danger';
        }

        return 'info';
    }
}
