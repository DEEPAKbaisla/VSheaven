# Fix Add Room Page Alignment

## Changes

### 1. `src/app/(admin)/admin/rooms/new/page.tsx`
- Put back link and "Create" badge on the same row using `flex items-center justify-between`
- Remove `mb-4` from both elements, add `mb-6` to the container div
- h1 and description stay below, left-aligned

### 2. `src/components/AddRoomForm.tsx`
- Remove `mx-auto` from Card className — keeps `max-w-2xl` for width but left-aligns to match header

## Verification
- `npx tsc --noEmit`
