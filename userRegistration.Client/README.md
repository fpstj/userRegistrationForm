# User Registration App

A clean, scalable React + TypeScript application for learning .NET Entity Framework.

## Project Structure

```
src/
├── components/          # React UI components
│   └── UserRegistration.tsx
├── context/            # Global state management
│   └── ApplicationContext.tsx
├── services/
│   ├── web-api/       # API interfaces (abstraction layer)
│   │   └── user-api.ts
│   └── rest/          # REST API implementations
│       └── user-rest-api.ts
├── App.tsx            # Main app with routing
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## Architecture Explained

### 1. **Services Layer** (`/services`)

#### `/web-api/user-api.ts` - The Abstraction Layer
- Defines **interfaces** (`IUserApi`) - the contract for what operations exist
- Defines **types** (`User`, `CreateUserRequest`) - data shapes
- `UserApi` class acts as a **pass-through wrapper**

**Why?**
- Components don't care HOW data is fetched (REST, GraphQL, Mock)
- Easy to swap implementations for testing or different backends
- Single source of truth for what operations are available

#### `/rest/user-rest-api.ts` - The Implementation
- **Concrete implementation** that makes actual HTTP calls
- Uses `fetch` to call your .NET backend
- Implements all methods from `IUserApi`
- Contains `handleResponse` for consistent error handling

**Why?**
- All HTTP logic isolated in one place
- Easy to add authentication, retry logic, caching
- Can create `MockUserApi` for testing without touching components

### 2. **Context** (`/context`)

#### `ApplicationContext.tsx` - Global State
- Creates React Context to provide API instances globally
- Initializes API services once at app startup
- Wraps entire app so any component can access APIs

**Why?**
- Avoid prop drilling (passing APIs through every component)
- Single initialization of services
- Any component can use `const { userApi } = useApplication()`

### 3. **Components** (`/components`)

#### `UserRegistration.tsx` - UI Component
- Uses `useApplication()` hook to get API
- Manages local state (form data, loading, errors)
- Calls API methods like `userApi.getUsers()`
- **Doesn't know HOW the API works** - just calls methods

**Why?**
- Clean separation: UI doesn't know about HTTP, URLs, etc.
- Easy to test: can inject mock API
- Reusable: can use same component with different API implementations

### 4. **App.tsx** - Main Entry
- Sets up routing with `react-router-dom`
- Wraps everything in `<ApplicationProvider>`
- Configures global layout/navigation

## How It All Connects

```
Component (UserRegistration)
    ↓ uses
ApplicationContext (provides APIs globally)
    ↓ provides
UserApi (abstraction wrapper)
    ↓ delegates to
UserRestApi (actual HTTP implementation)
    ↓ calls
.NET Backend API
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Runs on `http://localhost:3000`

## Backend Setup

Make sure your .NET backend is running on `http://localhost:5000` with endpoints:
- `GET /api/user` - Get all users
- `GET /api/user/{id}` - Get user by ID
- `POST /api/user` - Create user
- `PUT /api/user/{id}` - Update user
- `DELETE /api/user/{id}` - Delete user

## Key Concepts

### The Pattern: Interface → Wrapper → Implementation

1. **Interface** (`IUserApi`): Defines WHAT operations exist
2. **Wrapper** (`UserApi`): Pass-through for flexibility
3. **Implementation** (`UserRestApi`): HOW operations work

### Benefits of This Architecture

✅ **Scalable**: Easy to add new features
✅ **Testable**: Inject mock implementations
✅ **Maintainable**: Clear separation of concerns
✅ **Flexible**: Swap implementations without changing components
✅ **Type-Safe**: Full TypeScript support

## Adding New Features

### Add a new API endpoint:

1. Add method to `IUserApi` interface
2. Implement in `UserRestApi`
3. Use in components via `userApi.yourMethod()`

### Add a new component:

1. Create in `/components`
2. Import and use `useApplication()` hook
3. Add route in `App.tsx`
