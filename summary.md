# React, Hooks, TypeScript & React Native: A Beginner's Guide

## 1. React

### What is React?
React is a JavaScript library for building user interfaces, particularly web applications. It allows developers to create reusable UI components and manage how data changes over time.

### Key Concepts

#### Components
- Building blocks of React applications
- Reusable pieces of UI that can be composed together
- Like custom HTML elements with their own logic and appearance

#### Declarative Programming
- Describe WHAT the UI should look like for any given state
- React automatically updates and renders components when data changes
- Contrast with imperative programming (step-by-step instructions)

#### Virtual DOM
- Lightweight copy of the real DOM (Document Object Model)
- React calculates the most efficient way to update the actual DOM
- Improves performance by minimizing direct DOM manipulations

#### Unidirectional Data Flow
- Data flows down from parent to child components
- Events flow up from child to parent components
- Makes application behavior more predictable

### Beginner Concepts

#### Props (Properties)
- Read-only inputs passed to components
- Used to pass data from parent to child components
- Components cannot modify their own props

#### State
- Mutable internal data managed by a component
- When state changes, the component re-renders
- Each component can manage its own state

#### Props vs. State

| Aspect | Props | State |
|--------|-------|-------|
| Mutability | Immutable (read-only) | Mutable |
| Purpose | Pass data down | Manage internal data |
| Ownership | Parent component | Component itself |
| Triggers Re-render | When parent re-renders | When setState is called |

#### Context
- Global data sharing without passing props through every level
- Useful for theme, user authentication, language preferences
- Avoids "prop drilling" (passing props through multiple components)


## 2. React Hooks

### What are Hooks?
Hooks are functions that let you "hook into" React state and lifecycle features from function components. They were introduced to allow state management without writing class components.

### Common Hooks

#### useState
- Manages state in function components
- Returns the current state value and a function to update it
- Triggers re-render when state changes

**Example:**
```typescript
const [count, setCount] = useState(0);
```

#### useEffect
- Handles side effects (data fetching, subscriptions, DOM manipulations)
- Runs after component renders
- Can mimic lifecycle methods from class components

**Example:**
```typescript
useEffect(() => {
  // Side effect code here
  return () => {
    // Cleanup code here
  };
}, [dependencies]);
```

#### useContext
- Accesses context values without wrapping components
- Subscribes to context changes
- Alternative to Context.Consumer

#### useRef
- Creates mutable references that persist across re-renders
- Commonly used to access DOM elements directly
- Changing ref values doesn't trigger re-renders

#### useMemo
- Memoizes expensive calculations
- Only recalculates when dependencies change
- Improves performance by avoiding unnecessary computations

#### useCallback
- Memoizes callback functions
- Prevents unnecessary re-renders of child components
- Useful when passing callbacks to optimized children

### Component Lifecycle with Hooks

#### Mounting Phase
- Component is created and inserted into DOM
- `useEffect` with empty dependency array runs once after initial render

#### Updating Phase
- Component re-renders due to props or state changes
- `useEffect` with dependencies runs when specified values change

#### Unmounting Phase
- Component is removed from DOM
- Cleanup function in `useEffect` runs before unmounting


## 3. TypeScript with React

### Why TypeScript?
TypeScript adds static type checking to JavaScript, catching errors during development rather than at runtime.

### Benefits for React Development

#### Type Safety
- Catches type-related errors during development
- Prevents common bugs like accessing undefined properties
- Better IntelliSense and autocompletion

#### Safer Refactoring
- Confident code changes with immediate feedback
- TypeScript highlights breaking changes across your codebase

#### Better Documentation
- Types serve as documentation for your components
- Clear expectations for props and function parameters

### Key Concepts

#### User-Defined Types
```typescript
type User = {
  id: number;
  name: string;
  email: string;
};
```

#### Interfaces
```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}
```

#### Type vs Interface: Key Differences

While both `type` and `interface` can be used to define object shapes in TypeScript, they have important differences:

| Feature | Type | Interface |
|---------|------|-----------|
| **Declaration Merging** | ❌ Not supported | ✅ Supported - can merge multiple declarations |
| **Extending** | Uses `&` (intersection) | Uses `extends` keyword |
| **Primitives/Unions** | ✅ Can define primitives, unions, tuples | ❌ Only for object shapes |
| **Computed Properties** | ✅ Supported | ❌ Not supported |
| **Performance** | Slightly slower for large types | Faster for object types |
| **Error Messages** | Can be more verbose | Generally clearer |

**When to Use Type:**
```typescript
// Union types
type Status = 'pending' | 'approved' | 'rejected';

// Primitive aliases
type ID = string | number;

// Tuples
type Coordinate = [number, number];

// Computed properties
type Keys = 'name' | 'age';
type Person = {
  [K in Keys]: string;
};

// Complex intersections
type Admin = User & { role: 'admin' };
```

**When to Use Interface:**
```typescript
// Object shapes (especially for React components)
interface UserProps {
  name: string;
  age: number;
}

// Extending other interfaces
interface AdminProps extends UserProps {
  role: string;
}

// Declaration merging (useful for libraries)
interface Window {
  myCustomProperty: string;
}

interface Window {
  anotherProperty: number;
}
// Both declarations merge into one Window interface

// Class contracts
interface Drawable {
  draw(): void;
}

class Circle implements Drawable {
  draw() {
    // implementation
  }
}
```

**Best Practices:**
- Use `interface` for React component props and public API definitions
- Use `type` for unions, intersections, and utility types
- Be consistent within your project
- For objects, `interface` is generally preferred unless you need `type` features

#### Type Operations
- **Union Types**: `string | number` (value can be string OR number)
- **Intersection Types**: `TypeA & TypeB` (combines multiple types)
- **Optional Properties**: `property?: type` (property may be undefined)
- **Readonly Properties**: `readonly property: type` (cannot be modified)

#### Generic Types
- Reusable components that work with different types
- Common in React for flexible components that maintain type safety

**Example:**
```typescript
function identity<T>(arg: T): T {
  return arg;
}
```


## 4. React Native

### What is React Native?
React Native is a framework for building native mobile apps using React. It allows you to use React components that render to native platform UI elements.

### Why Use React Native?
- Write once, run on iOS and Android
- Native performance (not web views)
- Shared logic between web and mobile
- Large ecosystem of community packages

### Core Building Blocks

#### View
- Container component similar to HTML `div`
- Handles layout, touch events, and accessibility

#### Text
- Displays text content
- All text must be wrapped in `Text` components

#### Image
- Displays images from various sources
- Local assets, network images, or static resources

#### StyleSheet
- CSS-like styling for components
- Better performance than inline styles
- Type-safe styling with TypeScript

**Example:**
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
```

#### Button
- Basic button component
- Handles touch interactions
- Limited customization options

### React vs. React Native

| Aspect | React | React Native |
|--------|-------|--------------|
| Platform | Web browsers | iOS & Android |
| Rendering | DOM elements | Native components |
| Styling | CSS/Styled Components | StyleSheet API |
| Navigation | React Router | React Navigation/Native |
| Touch Events | Mouse events | Touch gestures |

## 5. Next Steps & Recommended Resources

### Learning Path
1. Start with React fundamentals (components, props, state)
2. Practice with React Hooks (useState, useEffect first)
3. Add TypeScript to existing React projects
4. Explore React Native after mastering React
5. Build small projects to reinforce concepts

### Official Documentation
- [React Official Docs](https://react.dev) - Main React documentation
- [React Beta Docs](https://react.dev) - Modern React concepts
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) - TypeScript learning
- [React Native Docs](https://reactnative.dev) - Mobile development guide

### Recommended Tutorials
- React Official Tutorial (Tic-Tac-Toe game)
- FreeCodeCamp React curriculum
- Scrimba React interactive course
- React Native Getting Started guide

## 6. Summary Table

| Technology | Purpose | Key Features | Best For |
|------------|---------|--------------|----------|
| React | UI Library | Components, Virtual DOM, Unidirectional Data Flow | Web applications, Interactive UIs |
| React Hooks | State Management | useState, useEffect, Custom Hooks | Function components, Side effects |
| TypeScript | Type Safety | Static typing, Interfaces, Generics | Large apps, Team projects, Maintenance |
| React Native | Mobile Development | Native components, Cross-platform | iOS/Android apps, Code reuse |

## 7. Running Your React Native App with Expo Go

### What is Expo Go?
Expo Go is a free, open-source mobile app that allows you to run your React Native projects on your physical device without building native code. It's perfect for development and testing.

### Prerequisites
1. **Install Expo Go on your mobile device:**
   - [Download for iOS](https://apps.apple.com/app/expo-go/id982107779) (App Store)
   - [Download for Android](https://play.google.com/store/apps/details?id=host.exp.exponent) (Google Play)

2. **Ensure your computer and phone are on the same Wi-Fi network**

### Step-by-Step Guide

#### 1. Install Dependencies
First, make sure you have Node.js installed, then install your project dependencies:

```bash
npm install
# or
yarn install
```

#### 2. Start the Development Server
Run the Expo development server:

```bash
npx expo start
```

This will start Metro Bundler and display a QR code in your terminal.

#### 3. Open Your App on Mobile Device

**For iOS:**
1. Open the Camera app on your iPhone
2. Point it at the QR code displayed in the terminal
3. Tap the notification that appears
4. The app will open in Expo Go

**For Android:**
1. Open the Expo Go app
2. Tap "Scan QR Code"
3. Scan the QR code from your terminal
4. The app will load automatically

#### 4. Alternative Connection Methods

If the QR code doesn't work:

```bash
# Send a link to your email
npx expo start --tunnel

# Use local network
npx expo start --lan

# Run on web browser
npx expo start --web
```

### Development Workflow

#### Live Reload
- Shake your device to open the developer menu
- Enable "Fast Refresh" for automatic updates when you save files

#### Common Developer Menu Options
- **Reload**: Manually reload the app
- **Debug Remote JS**: Open debugging tools in Chrome
- **Show Performance Monitor**: Display FPS and memory usage
- **Toggle Element Inspector**: Inspect UI elements

#### Useful Commands
```bash
# Clear cache and restart
npx expo start -c

# Run on specific platform
npx expo start --ios
npx expo start --android

# Open DevTools
npx expo start --dev-client
```

### Troubleshooting

| Issue | Solution |
|-------|----------|
| QR code won't scan | Ensure both devices are on the same network, try `--tunnel` flag |
| "Unable to connect" error | Check firewall settings, try restarting the development server |
| App won't reload | Shake device and select "Reload" from developer menu |
| Slow loading | Run `npx expo start -c` to clear cache |
| Metro bundler errors | Delete `node_modules` and `.expo` folders, run `npm install` again |

### Building for Production

When ready to deploy:

```bash
# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Build for both platforms
eas build --platform all
```

> **Note:** Building for production requires an Expo account and EAS CLI. Visit [Expo EAS Build Documentation](https://docs.expo.dev/build/introduction/) for more details.

## 8. Conclusion

Learning React and its ecosystem is a journey that opens doors to modern web and mobile development. Remember:

- **Start small** and build progressively more complex projects
- **Practice consistently** - concepts become clearer with hands-on experience
- **Don't be afraid to make mistakes** - debugging is a valuable skill
- **Join the community** - React has one of the most supportive developer communities

The combination of React, Hooks, TypeScript, and React Native provides a powerful toolkit for building applications across web and mobile platforms. Happy coding! 🚀

---

*This guide provides a foundation - continue learning through building real projects and exploring official documentation.*

