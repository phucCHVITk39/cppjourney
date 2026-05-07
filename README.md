# Learning Progress Mobile

Mobile frontend for the DMOJ-backed learning progress system.

## Stack

- Expo
- React Native
- TypeScript
- Expo Secure Store
- Expo Document Picker

## Structure

```txt
app/
  auth/
    login/
    otp/
    forgot-password/
    logout/
  admin/
    dashboard/
    classes/
    upload-problem/
    upload-contest/
    quizzes/
    notifications/
    alerts/
  parent/
    dashboard/
    classes/
    notifications/
    alerts/
    quizzes/
  shared/
    components/
    layouts/
    api/
    store/
    utils/
```

## Database Mapping

The app reads these Supabase tables through `app/shared/api/database.ts`:

- `profiles`
- `organizations`
- `member_organizations`
- `dmojs`
- `teachers`
- `students`
- `lessons`
- `problems`
- `tags`
- `lesson_problem`
- `problems_tags`
- `user_submission`
Screens for `notifications`, `alerts`, and `quizzes` are kept because they exist in the requested app structure, but the supplied schema has no matching tables. Those screens show an empty state or data derived from existing tables such as `user_submission`; they do not create fake records.

## App Settings

Settings are stored locally on the device with Expo Secure Store:

- OJ provider: `dmoj`, `vnoj`, `ptcoding`
- Custom OJ URL
- Display language: Vietnamese or English

## Run

```bash
npm install
npm start
```

Supabase config is loaded from `.env`:

```txt
EXPO_PUBLIC_SUPABASE_URL=...
EXPO_PUBLIC_SUPABASE_ANON_KEY=...
```

Demo accounts:

- `admin@example.com`
- `parent@example.com`

Any 4-digit OTP works in the current mock flow.

## API Integration Notes

Supabase table reads are centralized in `app/shared/api/database.ts`, then exposed through `app/shared/store/databaseStore.tsx`.

- Auth/session: `app/shared/store/authStore.ts`
- Shared API client: `app/shared/api/client.ts`
- Supabase client: `app/shared/api/supabase.ts`
- Database snapshot store: `app/shared/store/databaseStore.tsx`
- App settings store: `app/shared/store/settingsStore.tsx`
- Admin create flows: `app/admin/*`
- Parent viewing flows: `app/parent/*`
