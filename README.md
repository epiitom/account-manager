# Account Management System

A modern, full-featured account management application built with React 16+ that provides user authentication, profile management, and hierarchical folder organization.

## Features

### Authentication
- **User Registration** - Create new accounts with email validation
- **User Login** - Secure authentication with password protection
- **Session Persistence** - Maintains user sessions across browser refreshes
- **Password Visibility Toggle** - Enhanced UX for password input

### Account Management
- **View Profile** - Display user information in a clean interface
- **Edit Profile** - Update name, email, and phone number
- **Form Validation** - Real-time validation with clear error messages
- **Account Creation Date** - Track when the account was created

### Folder Structure
- **Create Folders** - Build hierarchical folder structures
- **Nested Organization** - Support for unlimited nesting levels
- **Expand/Collapse** - Interactive tree view for easy navigation
- **Delete Folders** - Remove folders and all nested children
- **Visual Hierarchy** - Clear indentation and icons for folder depth

## Tech Stack

- **React 16+** - Component-based UI framework
- **React Hooks** - useState, useEffect, useContext for state management
- **Context API** - Global authentication state management
- **Lucide React** - Modern icon library
- **Tailwind CSS** - Utility-first CSS framework
- **Persistent Storage** - Browser storage API for data persistence

## Architecture

### Component Structure
```
Root (AuthProvider)
├── App (Route Handler)
├── LoginPage
├── RegistrationPage
└── AccountPage
    ├── Profile Section
    └── FolderStructure Component
```

### State Management
- **AuthContext** - Centralized authentication state
- **Custom Hook (useAuth)** - Simplified auth state access
- **Local State** - Component-level form and UI state

### Data Flow
1. User actions trigger state updates
2. State changes saved to persistent storage
3. UI updates reflect current state
4. Sessions restored on page reload

## Key Implementation Details

### Authentication Flow
- Users stored in persistent storage with unique IDs
- Current session tracked separately for quick access
- Email uniqueness validation on registration
- Password matching validation for registration

### Folder Management
- Parent-child relationships using `parentId` references
- Recursive rendering for nested structures
- Cascade deletion for parent folders
- Expand/collapse state tracked with Set data structure

### Form Validation
- **Email** - Regex pattern validation
- **Password** - Minimum length requirements
- **Name** - Length and whitespace checks
- **Phone** - Optional 10-digit format validation

## Design Patterns Used

### 1. Provider Pattern
```javascript
<AuthProvider>
  <App />
</AuthProvider>
```
Provides authentication state to entire component tree.

### 2. Custom Hooks
```javascript
const { currentUser, login, logout } = useAuth();
```
Encapsulates auth logic for reusability.

### 3. Controlled Components
All form inputs use controlled component pattern with state.

### 4. Separation of Concerns
- Auth logic in Context/Provider
- UI components focus on presentation
- Business logic separated from rendering

## User Experience Features

- **Loading States** - Visual feedback during async operations
- **Disabled Buttons** - Prevent double-submission
- **Error Messages** - Clear, actionable feedback
- **Responsive Design** - Works on all screen sizes
- **Smooth Transitions** - CSS transitions for better UX
- **Intuitive Navigation** - Easy switching between pages

## Security Considerations

⚠️ **This is a frontend-only demonstration project.**

For production use, implement:
- Backend API with proper authentication
- Password hashing (bcrypt/argon2)
- JWT or session-based auth
- HTTPS for secure transmission
- CSRF protection
- Rate limiting for login attempts
- Input sanitization
- SQL injection prevention

## Limitations & Production Roadmap

### Current Limitations
- No backend server
- Passwords stored in plain text
- Client-side validation only
- No email verification
- No password reset functionality

### Production Requirements
1. **Backend API** - Node.js/Express or similar
2. **Database** - PostgreSQL/MongoDB for data persistence
3. **Authentication** - JWT tokens with refresh mechanism
4. **Email Service** - Verification and password reset
5. **Security Headers** - CORS, CSP, etc.
6. **Rate Limiting** - Prevent brute force attacks
7. **Logging** - Track authentication events
8. **Testing** - Unit and integration tests

## Installation & Setup

```bash
# This is a React component meant to be used in Claude.ai artifacts
# No installation required - it runs directly in the browser
```

## Usage

1. **Registration** - Click "Register here" and create an account
2. **Login** - Use your credentials to sign in
3. **View Profile** - See your account information
4. **Edit Profile** - Click "Edit Profile" to update details
5. **Create Folders** - Use the folder structure section
6. **Organize** - Create nested folders for organization
7. **Logout** - Click logout to end your session

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

Requires JavaScript enabled and modern browser with ES6+ support.

## Performance Optimization

- Efficient re-renders with React hooks
- Memoization opportunities for folder tree
- Lazy loading potential for large folder structures
- Optimistic UI updates for better perceived performance

## Future Enhancements

- [ ] File upload support within folders
- [ ] Folder sharing between users
- [ ] Search functionality for folders
- [ ] Drag-and-drop folder reorganization
- [ ] Folder color coding
- [ ] Export/Import folder structure
- [ ] Two-factor authentication
- [ ] OAuth integration (Google, GitHub)
- [ ] Dark mode theme
- [ ] Account deletion feature

## License

This project is a demonstration application for educational purposes.

## Contributing

This is a demo project. For improvements or suggestions, consider:
- Adding proper backend implementation
- Implementing security best practices
- Adding comprehensive test coverage
- Improving accessibility (ARIA labels, keyboard navigation)

---

**Built with React** | **Styled with Tailwind CSS** | **Icons by Lucide**
