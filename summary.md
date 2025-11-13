# Basic React Native Components - Class Two

## Introduction

React Native uses platform-specific components for building mobile apps. This guide covers Flexbox layout and essential components.

---

## 1. Flexbox Layout

### What is Flexbox?

Flexbox is React Native's primary layout system. **Key difference from web:** React Native defaults to `flexDirection: 'column'` (vertical).

**Axis Concepts:**
- `flexDirection: 'column'` → Main: vertical ↓, Cross: horizontal →
- `flexDirection: 'row'` → Main: horizontal →, Cross: vertical ↓

### Essential Flexbox Properties

#### Container Properties (Parent)

These properties are applied to the container (parent View):

##### 1. flexDirection

Defines the main axis direction.

```typescript
import { View, StyleSheet } from 'react-native';

// Column (default) - items stack vertically
<View style={styles.column}>
  <View style={styles.box} />
  <View style={styles.box} />
  <View style={styles.box} />
</View>

// Row - items line up horizontally
<View style={styles.row}>
  <View style={styles.box} />
  <View style={styles.box} />
  <View style={styles.box} />
</View>

const styles = StyleSheet.create({
  column: {
    flexDirection: 'column', // default, can be omitted
  },
  row: {
    flexDirection: 'row',
  },
  box: {
    width: 50,
    height: 50,
    backgroundColor: '#3498db',
    margin: 5,
  },
});
```

**Values:**
- `column` (default) - Top to bottom
- `column-reverse` - Bottom to top
- `row` - Left to right
- `row-reverse` - Right to left

##### 2. justifyContent

Aligns items along the **main axis**.

```typescript
import { View, StyleSheet } from 'react-native';

export default function JustifyContentExample() {
  return (
    <>
      {/* Align to start */}
      <View style={[styles.container, { justifyContent: 'flex-start' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Center items */}
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Align to end */}
      <View style={[styles.container, { justifyContent: 'flex-end' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Space between items */}
      <View style={[styles.container, { justifyContent: 'space-between' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Space around items */}
      <View style={[styles.container, { justifyContent: 'space-around' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Space evenly */}
      <View style={[styles.container, { justifyContent: 'space-evenly' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 100,
    backgroundColor: '#ecf0f1',
    marginBottom: 10,
  },
  box: {
    width: 50,
    height: 50,
    backgroundColor: '#3498db',
  },
});
```

**Values:**
- `flex-start` (default) - Pack items at the start
- `flex-end` - Pack items at the end
- `center` - Center items
- `space-between` - Even spacing, no space at edges
- `space-around` - Even spacing, half space at edges
- `space-evenly` - Even spacing including edges

##### 3. alignItems

Aligns items along the **cross axis**.

```typescript
import { View, StyleSheet } from 'react-native';

export default function AlignItemsExample() {
  return (
    <>
      {/* Align to start of cross axis */}
      <View style={[styles.container, { alignItems: 'flex-start' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Center on cross axis */}
      <View style={[styles.container, { alignItems: 'center' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Align to end of cross axis */}
      <View style={[styles.container, { alignItems: 'flex-end' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Stretch to fill cross axis */}
      <View style={[styles.container, { alignItems: 'stretch' }]}>
        <View style={[styles.box, { width: 50 }]} />
        <View style={[styles.box, { width: 50 }]} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 100,
    backgroundColor: '#ecf0f1',
    marginBottom: 10,
  },
  box: {
    width: 50,
    height: 50,
    backgroundColor: '#e74c3c',
  },
});
```

**Values:**
- `flex-start` - Align to start of cross axis
- `flex-end` - Align to end of cross axis
- `center` - Center on cross axis
- `stretch` - Stretch to fill container
- `baseline` - Align based on text baseline

##### 4. flexWrap

Controls whether items wrap to new lines.

```typescript
import { View, StyleSheet } from 'react-native';

export default function FlexWrapExample() {
  return (
    <>
      {/* No wrap - items may overflow */}
      <View style={[styles.container, { flexWrap: 'nowrap' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
      </View>

      {/* Wrap - items move to next line */}
      <View style={[styles.container, { flexWrap: 'wrap' }]}>
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: 200,
    backgroundColor: '#ecf0f1',
    marginBottom: 10,
  },
  box: {
    width: 50,
    height: 50,
    backgroundColor: '#2ecc71',
    margin: 5,
  },
});
```

**Values:**
- `nowrap` (default) - All items on one line
- `wrap` - Items wrap to multiple lines
- `wrap-reverse` - Items wrap in reverse order

##### 5. alignContent

Aligns multiple lines along the cross axis (only works with `flexWrap: 'wrap'`).

```typescript
import { View, StyleSheet } from 'react-native';

export default function AlignContentExample() {
  return (
    <View style={styles.container}>
      <View style={styles.box} />
      <View style={styles.box} />
      <View style={styles.box} />
      <View style={styles.box} />
      <View style={styles.box} />
      <View style={styles.box} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'space-between', // or 'center', 'flex-start', etc.
    height: 300,
    width: 200,
    backgroundColor: '#ecf0f1',
  },
  box: {
    width: 60,
    height: 60,
    backgroundColor: '#9b59b6',
    margin: 5,
  },
});
```

#### Item Properties (Children)

These properties are applied to child elements:

##### 1. flex

Defines how much space an item should take relative to siblings.

```typescript
import { View, StyleSheet } from 'react-native';

export default function FlexExample() {
  return (
    <View style={styles.container}>
      {/* Takes 1 part of available space */}
      <View style={[styles.box, { flex: 1, backgroundColor: '#3498db' }]} />
      
      {/* Takes 2 parts of available space (twice as much) */}
      <View style={[styles.box, { flex: 2, backgroundColor: '#e74c3c' }]} />
      
      {/* Takes 1 part of available space */}
      <View style={[styles.box, { flex: 1, backgroundColor: '#2ecc71' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  box: {
    height: 50,
  },
});
```

##### 2. alignSelf

Overrides the container's `alignItems` for a specific item.

```typescript
import { View, StyleSheet } from 'react-native';

export default function AlignSelfExample() {
  return (
    <View style={styles.container}>
      <View style={[styles.box, { alignSelf: 'flex-start' }]} />
      <View style={[styles.box, { alignSelf: 'center' }]} />
      <View style={[styles.box, { alignSelf: 'flex-end' }]} />
      <View style={[styles.box, { alignSelf: 'stretch' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 200,
    backgroundColor: '#ecf0f1',
  },
  box: {
    width: 50,
    height: 50,
    backgroundColor: '#f39c12',
    margin: 5,
  },
});
```

**Values:** Same as `alignItems` (flex-start, flex-end, center, stretch, baseline, auto)

##### 3. flexGrow, flexShrink, flexBasis

Fine-grained control over flex behavior:

```typescript
import { View, StyleSheet } from 'react-native';

export default function FlexDetailsExample() {
  return (
    <View style={styles.container}>
      {/* Grows to fill space, shrinks if needed, starts at 50 */}
      <View style={[styles.box, { 
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 50,
      }]} />
      
      {/* Doesn't grow, doesn't shrink, stays at 100 */}
      <View style={[styles.box, { 
        flexGrow: 0,
        flexShrink: 0,
        flexBasis: 100,
      }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  box: {
    height: 50,
    backgroundColor: '#1abc9c',
    margin: 5,
  },
});
```

### Common Layout Patterns

#### 1. Centering Content

```typescript
import { View, Text, StyleSheet } from 'react-native';

export default function CenteredContent() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Centered!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // Center on main axis (vertical)
    alignItems: 'center',     // Center on cross axis (horizontal)
    backgroundColor: '#ecf0f1',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
```

#### 2. Header, Content, Footer Layout

```typescript
import { View, Text, StyleSheet } from 'react-native';

export default function AppLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Header</Text>
      </View>
      
      <View style={styles.content}>
        <Text>Main Content (grows to fill space)</Text>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Footer</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 60,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1, // Takes remaining space
    backgroundColor: '#fff',
    padding: 20,
  },
  footer: {
    height: 50,
    backgroundColor: '#2c3e50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: '#fff',
  },
});
```

#### 3. Two Column Layout

```typescript
import { View, Text, StyleSheet } from 'react-native';

export default function TwoColumnLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.leftColumn}>
        <Text>Left Column (1/3)</Text>
      </View>
      
      <View style={styles.rightColumn}>
        <Text>Right Column (2/3)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  leftColumn: {
    flex: 1,
    backgroundColor: '#e8f4f8',
    padding: 20,
  },
  rightColumn: {
    flex: 2,
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
});
```

#### 4. Grid Layout

```typescript
import { View, StyleSheet } from 'react-native';

export default function GridLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.cell} />
        <View style={styles.cell} />
        <View style={styles.cell} />
      </View>
      <View style={styles.row}>
        <View style={styles.cell} />
        <View style={styles.cell} />
        <View style={styles.cell} />
      </View>
      <View style={styles.row}>
        <View style={styles.cell} />
        <View style={styles.cell} />
        <View style={styles.cell} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  cell: {
    flex: 1,
    height: 100,
    backgroundColor: '#3498db',
    margin: 5,
    borderRadius: 8,
  },
});
```

#### 5. Space Between Items

```typescript
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function SpaceBetween() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Title</Text>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Action</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between', // Title on left, button on right
    alignItems: 'center',
    paddingVertical: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#3498db',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
```

### Flexbox Properties Quick Reference

| Property | Applied To | Values | Purpose |
|----------|-----------|--------|---------|
| `flexDirection` | Container | column, row, column-reverse, row-reverse | Main axis direction |
| `justifyContent` | Container | flex-start, flex-end, center, space-between, space-around, space-evenly | Main axis alignment |
| `alignItems` | Container | flex-start, flex-end, center, stretch, baseline | Cross axis alignment |
| `alignContent` | Container | flex-start, flex-end, center, stretch, space-between, space-around | Multi-line alignment |
| `flexWrap` | Container | nowrap, wrap, wrap-reverse | Wrapping behavior |
| `flex` | Item | number | Flex grow/shrink factor |
| `flexGrow` | Item | number | How much to grow |
| `flexShrink` | Item | number | How much to shrink |
| `flexBasis` | Item | number, auto | Initial size |
| `alignSelf` | Item | auto, flex-start, flex-end, center, stretch, baseline | Override alignItems |

### Best Practices

✅ **Use `flex: 1` for components that should fill available space**
```typescript
<View style={{ flex: 1 }}>
  {/* This takes all available space */}
</View>
```

✅ **Combine `justifyContent` and `alignItems` for centering**
```typescript
<View style={{ justifyContent: 'center', alignItems: 'center' }}>
  {/* This is centered both ways */}
</View>
```

✅ **Use `flexDirection: 'row'` for horizontal layouts**
```typescript
<View style={{ flexDirection: 'row' }}>
  <View style={{ flex: 1 }} />
  <View style={{ flex: 1 }} />
</View>
```

✅ **Remember: React Native defaults to `flexDirection: 'column'`**
```typescript
// These are the same:
<View style={{ flexDirection: 'column' }}>...</View>
<View>...</View>
```

❌ **Avoid setting both width/height AND flex on the same axis**
```typescript
// Bad - conflicting
<View style={{ flex: 1, width: 100 }}>...</View>

// Good - use one or the other
<View style={{ flex: 1 }}>...</View>
<View style={{ width: 100 }}>...</View>
```

---

## 2. View Component

### What is View?

The `View` component is the most fundamental building block in React Native. It's a container that supports layout with flexbox, styling, touch handling, and accessibility controls.

**Web Equivalent:** Similar to `<div>` in HTML

### Key Features

- **Container for other components** - Can nest other Views, Text, Images, etc.
- **Flexbox layout** - Uses flexbox for responsive layouts by default
- **Styling support** - Can apply styles for backgrounds, borders, shadows, etc.
- **Touch handling** - Can respond to touch events
- **Accessibility** - Supports screen readers and accessibility features

### Basic Example

```typescript
import { View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        {/* Child components go here */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: '#3498db',
    borderRadius: 10,
  },
});
```

### Common Use Cases

- Creating layout containers
- Grouping related elements
- Applying background colors or images
- Creating cards, boxes, and sections
- Building responsive grid layouts

### Common Style Props

| Property | Description | Example |
|----------|-------------|---------|
| `flex` | Flex factor for flexible sizing | `flex: 1` |
| `flexDirection` | Direction of children (row/column) | `flexDirection: 'row'` |
| `justifyContent` | Alignment along main axis | `justifyContent: 'center'` |
| `alignItems` | Alignment along cross axis | `alignItems: 'center'` |
| `backgroundColor` | Background color | `backgroundColor: '#fff'` |
| `padding` | Inner spacing | `padding: 20` |
| `margin` | Outer spacing | `margin: 10` |
| `borderRadius` | Rounded corners | `borderRadius: 8` |
| `borderWidth` | Border thickness | `borderWidth: 1` |
| `borderColor` | Border color | `borderColor: '#ccc'` |

### Advanced Example - Flexbox Layout

```typescript
import { View, StyleSheet } from 'react-native';

export default function FlexboxExample() {
  return (
    <View style={styles.container}>
      <View style={styles.header} />
      <View style={styles.content}>
        <View style={styles.sidebar} />
        <View style={styles.main} />
      </View>
      <View style={styles.footer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  header: {
    height: 60,
    backgroundColor: '#3498db',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 100,
    backgroundColor: '#ecf0f1',
  },
  main: {
    flex: 1,
    backgroundColor: '#fff',
  },
  footer: {
    height: 50,
    backgroundColor: '#2c3e50',
  },
});
```

---

## 2. Text Component

### What is Text?

The `Text` component is used to display text content. In React Native, **all text must be wrapped in a `<Text>` component** - you cannot put raw text directly in a View.

**Web Equivalent:** Similar to `<p>`, `<span>`, `<h1>`, etc. in HTML

### Key Features

- **Required for all text** - React Native enforces text wrapping
- **Nestable** - Text components can be nested for styling
- **Touch handling** - Can respond to press events
- **Text styling** - Font size, weight, color, alignment, etc.
- **Text inheritance** - Nested Text inherits parent Text styles

### Basic Example

```typescript
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, React Native!</Text>
      <Text style={styles.subtitle}>Welcome to mobile development</Text>
      <Text style={styles.body}>
        This is a paragraph of text. You can style it with various
        properties like fontSize, color, and fontWeight.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#7f8c8d',
    marginBottom: 15,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#34495e',
  },
});
```

### Nested Text Example

```typescript
import { Text, StyleSheet } from 'react-native';

export default function NestedText() {
  return (
    <Text style={styles.base}>
      I am <Text style={styles.bold}>bold</Text>
      {' and '}
      <Text style={styles.italic}>italic</Text>
      {' text in one line.'}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontSize: 16,
    color: '#2c3e50',
  },
  bold: {
    fontWeight: 'bold',
  },
  italic: {
    fontStyle: 'italic',
    color: '#3498db',
  },
});
```

### Common Style Props

| Property | Description | Example |
|----------|-------------|---------|
| `fontSize` | Size of the text | `fontSize: 16` |
| `fontWeight` | Weight of the font | `fontWeight: 'bold'` |
| `fontStyle` | Normal or italic | `fontStyle: 'italic'` |
| `color` | Text color | `color: '#333'` |
| `textAlign` | Horizontal alignment | `textAlign: 'center'` |
| `lineHeight` | Line spacing | `lineHeight: 24` |
| `letterSpacing` | Space between characters | `letterSpacing: 1` |
| `textDecorationLine` | Underline, line-through | `textDecorationLine: 'underline'` |
| `textTransform` | Uppercase, lowercase, etc. | `textTransform: 'uppercase'` |
| `numberOfLines` | Limit lines displayed | `numberOfLines: 2` |

### Interactive Text Example

```typescript
import { Text, StyleSheet, Alert } from 'react-native';

export default function InteractiveText() {
  const handlePress = () => {
    Alert.alert('Text Pressed!', 'You tapped on the text');
  };

  return (
    <Text style={styles.link} onPress={handlePress}>
      Tap me!
    </Text>
  );
}

const styles = StyleSheet.create({
  link: {
    fontSize: 16,
    color: '#3498db',
    textDecorationLine: 'underline',
  },
});
```

### Truncating Long Text

```typescript
import { Text, StyleSheet } from 'react-native';

export default function TruncatedText() {
  return (
    <Text 
      style={styles.text} 
      numberOfLines={2}
      ellipsizeMode="tail"
    >
      This is a very long text that will be truncated after two lines.
      The ellipsizeMode determines where the ellipsis (...) appears.
      This text will be cut off with "..." at the end.
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
});
```

---

## 3. Pressable Component

### What is Pressable?

`Pressable` is a Core Component wrapper that detects various stages of press interactions on any of its defined children. It's the modern, recommended way to handle touch interactions in React Native.

**Key Advantage:** Provides detailed feedback about the press state and supports various press events.

### Key Features

- **Highly customizable** - Fine-grained control over press behavior
- **Press states** - Know when component is being pressed
- **Multiple events** - onPressIn, onPressOut, onLongPress, etc.
- **Accessibility** - Built-in accessibility support
- **Hit rectangles** - Customize touchable area
- **Ripple effect** - Android ripple effect support

### Basic Example

```typescript
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => Alert.alert('Pressed!', 'Button was pressed')}
      >
        <Text style={styles.buttonText}>Press Me</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#3498db',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
```

### Press State Styling

```typescript
import { Pressable, Text, StyleSheet } from 'react-native';

export default function PressableState() {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed
      ]}
      onPress={() => console.log('Pressed!')}
    >
      {({ pressed }) => (
        <Text style={styles.text}>
          {pressed ? 'Pressed!' : 'Press Me'}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#3498db',
    padding: 16,
    borderRadius: 8,
  },
  buttonPressed: {
    backgroundColor: '#2980b9',
    transform: [{ scale: 0.98 }],
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
```

### Pressable Events

| Event | Description | Use Case |
|-------|-------------|----------|
| `onPress` | Called when press is released | Button clicks |
| `onPressIn` | Called when press begins | Visual feedback start |
| `onPressOut` | Called when press ends | Visual feedback end |
| `onLongPress` | Called after long press | Context menus, options |
| `onHoverIn` | Mouse enters (web/desktop) | Hover effects |
| `onHoverOut` | Mouse leaves (web/desktop) | Hover effects |

### Advanced Example with Multiple Events

```typescript
import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AdvancedPressable() {
  const [status, setStatus] = useState('Idle');
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
        onPressIn={() => setStatus('Pressing...')}
        onPressOut={() => setStatus('Released')}
        onPress={() => {
          setCount(count + 1);
          setStatus('Pressed!');
        }}
        onLongPress={() => {
          setCount(0);
          setStatus('Long Pressed - Reset!');
        }}
        delayLongPress={1000}
      >
        <Text style={styles.buttonText}>Interactive Button</Text>
      </Pressable>

      <Text style={styles.statusText}>Status: {status}</Text>
      <Text style={styles.countText}>Press Count: {count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  button: {
    backgroundColor: '#3498db',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  pressed: {
    backgroundColor: '#2980b9',
    elevation: 1,
    transform: [{ scale: 0.96 }],
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusText: {
    marginTop: 20,
    fontSize: 16,
    color: '#2c3e50',
  },
  countText: {
    marginTop: 10,
    fontSize: 14,
    color: '#7f8c8d',
  },
});
```

### Android Ripple Effect

```typescript
import { Pressable, Text, StyleSheet } from 'react-native';

export default function RippleButton() {
  return (
    <Pressable
      style={styles.button}
      android_ripple={{
        color: 'rgba(255, 255, 255, 0.3)',
        borderless: false,
      }}
      onPress={() => console.log('Pressed with ripple!')}
    >
      <Text style={styles.text}>Android Ripple</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#e74c3c',
    padding: 16,
    borderRadius: 8,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
```

---

## 4. TouchableOpacity Component

### What is TouchableOpacity?

`TouchableOpacity` is a wrapper that reduces the opacity of the wrapped view when pressed, providing visual feedback. It's one of the older touchable components but still widely used.

**Note:** `Pressable` is now recommended for new projects, but `TouchableOpacity` is still popular and valid.

### Key Features

- **Simple opacity feedback** - Automatically dims on press
- **Customizable opacity** - Control the pressed opacity level
- **Easy to use** - Simple API for basic interactions
- **Cross-platform** - Consistent behavior on iOS and Android

### Basic Example

```typescript
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.7}
        onPress={() => Alert.alert('Success', 'Button pressed!')}
      >
        <Text style={styles.buttonText}>Tap Me</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#2ecc71',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
```

### Common Props

| Property | Type | Description | Default |
|----------|------|-------------|---------|
| `activeOpacity` | number | Opacity when pressed (0-1) | 0.2 |
| `onPress` | function | Called on press | - |
| `onLongPress` | function | Called on long press | - |
| `disabled` | boolean | Disables interaction | false |
| `delayPressIn` | number | Delay before onPressIn (ms) | 0 |
| `delayPressOut` | number | Delay before onPressOut (ms) | 100 |
| `delayLongPress` | number | Delay before onLongPress (ms) | 500 |

### Multiple Buttons Example

```typescript
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MultipleButtons() {
  const handlePress = (buttonName: string) => {
    console.log(`${buttonName} pressed`);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, styles.primary]}
        activeOpacity={0.7}
        onPress={() => handlePress('Primary')}
      >
        <Text style={styles.buttonText}>Primary</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondary]}
        activeOpacity={0.8}
        onPress={() => handlePress('Secondary')}
      >
        <Text style={[styles.buttonText, styles.secondaryText]}>
          Secondary
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.danger]}
        activeOpacity={0.6}
        onPress={() => handlePress('Danger')}
      >
        <Text style={styles.buttonText}>Delete</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.disabled]}
        activeOpacity={1}
        disabled={true}
      >
        <Text style={[styles.buttonText, styles.disabledText]}>
          Disabled
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 12,
  },
  button: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: '#3498db',
  },
  secondary: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  danger: {
    backgroundColor: '#e74c3c',
  },
  disabled: {
    backgroundColor: '#bdc3c7',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  secondaryText: {
    color: '#3498db',
  },
  disabledText: {
    color: '#7f8c8d',
  },
});
```

### Pressable vs TouchableOpacity

| Feature | Pressable | TouchableOpacity |
|---------|-----------|------------------|
| **Feedback Style** | Fully customizable | Opacity only |
| **API** | Modern, flexible | Simple, straightforward |
| **Press States** | Detailed (pressed, hovered) | Basic |
| **Performance** | Better | Good |
| **Recommendation** | ✅ Preferred for new code | Still valid, widely used |
| **Use Case** | Complex interactions | Simple buttons |

---

## 5. Image Component

### What is Image?

The `Image` component is used to display images from various sources including local files, network URLs, and static resources.

### Key Features

- **Multiple sources** - Local files, network URLs, base64
- **Resizing modes** - Control how images scale
- **Loading states** - Handle loading and errors
- **Performance** - Automatic caching for network images
- **Accessibility** - Alt text support

### Basic Example

```typescript
import { View, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Local image */}
      <Image
        source={require('./assets/logo.png')}
        style={styles.image}
      />

      {/* Network image */}
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  image: {
    width: 100,
    height: 100,
  },
});
```

### Image Sources

```typescript
import { Image } from 'react-native';

// Local image (require)
<Image source={require('./assets/image.png')} />

// Network image (URI)
<Image source={{ uri: 'https://example.com/image.jpg' }} />

// Base64 image
<Image source={{ uri: 'data:image/png;base64,iVBORw0KG...' }} />

// Local file system (after download)
<Image source={{ uri: 'file:///path/to/image.jpg' }} />
```

### Resize Modes

| Mode | Description | Use Case |
|------|-------------|----------|
| `cover` | Scale to fill, may crop | Default, backgrounds |
| `contain` | Scale to fit, no crop | Full image visible |
| `stretch` | Stretch to fill | Distorts image |
| `repeat` | Tile the image | Patterns |
| `center` | Center without scaling | Icons |

```typescript
import { Image, StyleSheet } from 'react-native';

export default function ResizeModes() {
  const imageUrl = 'https://reactnative.dev/img/tiny_logo.png';

  return (
    <>
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="contain"
      />
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="stretch"
      />
    </>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 200,
    height: 200,
    backgroundColor: '#ecf0f1',
  },
});
```

### Loading States

```typescript
import { useState } from 'react';
import { View, Image, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function ImageWithLoading() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <View style={styles.container}>
      {loading && (
        <ActivityIndicator 
          size="large" 
          color="#3498db" 
          style={styles.loader}
        />
      )}
      
      {error && (
        <Text style={styles.errorText}>Failed to load image</Text>
      )}

      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.image}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: 300,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loader: {
    position: 'absolute',
    zIndex: 1,
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 14,
  },
});
```

### Background Image

```typescript
import { ImageBackground, View, Text, StyleSheet } from 'react-native';

export default function BackgroundImage() {
  return (
    <ImageBackground
      source={{ uri: 'https://example.com/background.jpg' }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.text}>Text Over Image</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
    borderRadius: 10,
  },
  text: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
```

### Common Props

| Property | Type | Description |
|----------|------|-------------|
| `source` | object/number | Image source (local or URI) |
| `style` | object | Styling for the image |
| `resizeMode` | string | How to resize image |
| `defaultSource` | object | Placeholder while loading (iOS) |
| `onLoad` | function | Called when load completes |
| `onError` | function | Called on load error |
| `accessible` | boolean | Accessibility enabled |
| `accessibilityLabel` | string | Alt text for image |

---

## 6. SafeAreaView Component

### What is SafeAreaView?

`SafeAreaView` renders content within the safe area boundaries of a device. This is crucial for devices with notches, rounded corners, or home indicators (like iPhone X and newer).

**Important:** Only works on iOS 11+ and has limited functionality on Android.

### Key Features

- **Automatic padding** - Adds padding to avoid notches and safe areas
- **iOS focused** - Primary benefit on iOS devices
- **Flexible edges** - Control which edges are protected
- **Essential for modern iOS** - Must-have for iPhone X and newer

### Basic Example

```typescript
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.text}>
          This content is within the safe area
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3498db',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  text: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
});
```

### Better Alternative: react-native-safe-area-context

For better cross-platform support, use the `react-native-safe-area-context` library:

```bash
npx expo install react-native-safe-area-context
```

```typescript
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Header</Text>
        </View>
        
        <View style={styles.content}>
          <Text>Main Content</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#3498db',
    padding: 16,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
});
```

### Using useSafeAreaInsets Hook

```typescript
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, Text, StyleSheet } from 'react-native';

function Screen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={{
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
        backgroundColor: '#3498db',
      }}>
        <Text style={styles.text}>
          Top: {insets.top}, Bottom: {insets.bottom}
        </Text>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Screen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    padding: 20,
  },
});
```

### Controlling Safe Area Edges

```typescript
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet } from 'react-native';

export default function CustomEdges() {
  return (
    <SafeAreaView 
      style={styles.container}
      edges={['top']} // Only protect top edge
    >
      <View style={styles.header}>
        <Text style={styles.headerText}>Header (Safe)</Text>
      </View>
      
      <View style={styles.content}>
        <Text>Content</Text>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Footer (No safe area)</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#3498db',
    padding: 16,
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  footer: {
    backgroundColor: '#2c3e50',
    padding: 16,
  },
  footerText: {
    color: '#fff',
    fontSize: 14,
  },
});
```

---

## 7. Component Comparison Table

| Component | Purpose | Best For | Touch Events |
|-----------|---------|----------|--------------|
| **View** | Layout container | Structure, layouts, grouping | Basic |
| **Text** | Display text | All text content | Yes (onPress) |
| **Pressable** | Touch wrapper | Interactive elements, buttons | Advanced |
| **TouchableOpacity** | Touch wrapper | Simple buttons | Basic |
| **Image** | Display images | Photos, icons, graphics | No |
| **SafeAreaView** | Safe area wrapper | Root-level layouts (iOS) | No |

---

## 8. Complete Example App

Here's a complete example combining all the components:

```typescript
import { useState } from 'react';
import { 
  View, 
  Text, 
  Pressable, 
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require('./assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>React Native Components</Text>
          <Text style={styles.subtitle}>Class Two Demo</Text>
        </View>

        {/* Counter Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Counter: {count}</Text>
          
          <View style={styles.buttonRow}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => setCount(count + 1)}
            >
              <Text style={styles.buttonText}>Increment</Text>
            </Pressable>

            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              activeOpacity={0.7}
              onPress={() => setCount(count - 1)}
            >
              <Text style={[styles.buttonText, styles.secondaryButtonText]}>
                Decrement
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.dangerButton]}
            activeOpacity={0.8}
            onPress={() => setCount(0)}
          >
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
        </View>

        {/* Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Info</Text>
          <View style={styles.card}>
            <Text style={styles.cardText}>
              This app demonstrates the basic React Native components:
            </Text>
            <Text style={styles.listItem}>• View for layouts</Text>
            <Text style={styles.listItem}>• Text for content</Text>
            <Text style={styles.listItem}>• Pressable for interactions</Text>
            <Text style={styles.listItem}>• TouchableOpacity for buttons</Text>
            <Text style={styles.listItem}>• Image for graphics</Text>
            <Text style={styles.listItem}>• SafeAreaView for safe areas</Text>
          </View>
        </View>

        {/* Image Gallery */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Image Gallery</Text>
          <View style={styles.imageGrid}>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
                style={styles.gridImage}
                resizeMode="cover"
              />
            </View>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
                style={styles.gridImage}
                resizeMode="cover"
              />
            </View>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
                style={styles.gridImage}
                resizeMode="cover"
              />
            </View>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
                style={styles.gridImage}
                resizeMode="cover"
              />
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Built with React Native
          </Text>
          <Pressable onPress={() => Alert.alert('Info', 'HNG Learn - Class Two')}>
            <Text style={styles.link}>Learn More</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#3498db',
    padding: 24,
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#ecf0f1',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#2ecc71',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  dangerButton: {
    backgroundColor: '#e74c3c',
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  secondaryButtonText: {
    color: '#3498db',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardText: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 12,
    lineHeight: 24,
  },
  listItem: {
    fontSize: 15,
    color: '#34495e',
    marginBottom: 6,
    lineHeight: 22,
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  imageContainer: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#ecf0f1',
    borderRadius: 8,
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  link: {
    fontSize: 14,
    color: '#3498db',
    textDecorationLine: 'underline',
  },
});
```

---

## 9. Best Practices

### Layout

- ✅ Use `View` for all layout containers
- ✅ Leverage Flexbox for responsive designs
- ✅ Use `SafeAreaView` (from react-native-safe-area-context) at root level
- ✅ Avoid hardcoded dimensions when possible

### Text

- ✅ Always wrap text in `Text` components
- ✅ Use consistent font sizes and weights
- ✅ Provide `numberOfLines` for long text
- ✅ Use `accessibilityLabel` for screen readers

### Touch Components

- ✅ Use `Pressable` for new projects (more flexible)
- ✅ Use `TouchableOpacity` for simple button interactions
- ✅ Provide visual feedback for all interactive elements
- ✅ Make touch targets at least 44x44 points

### Images

- ✅ Specify width and height explicitly
- ✅ Use appropriate `resizeMode`
- ✅ Handle loading and error states
- ✅ Provide `accessibilityLabel` for images
- ✅ Use local images for better performance

### Performance

- ✅ Use `StyleSheet.create()` instead of inline styles
- ✅ Avoid heavy calculations in render
- ✅ Use `useMemo` and `useCallback` when appropriate
- ✅ Optimize images before bundling

---

## 10. Common Patterns

### Card Component

```typescript
import { View, Text, StyleSheet } from 'react-native';

interface CardProps {
  title: string;
  description: string;
}

export function Card({ title, description }: CardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
});
```

### Button Component

```typescript
import { Pressable, Text, StyleSheet } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
}

export function Button({ title, onPress, variant = 'primary' }: ButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <Text style={[
        styles.text,
        variant === 'secondary' && styles.secondaryText,
      ]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: '#3498db',
  },
  secondary: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  danger: {
    backgroundColor: '#e74c3c',
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  secondaryText: {
    color: '#3498db',
  },
});
```

---

## 11. Resources

### Official Documentation
- [React Native Components](https://reactnative.dev/docs/components-and-apis)
- [View Documentation](https://reactnative.dev/docs/view)
- [Text Documentation](https://reactnative.dev/docs/text)
- [Pressable Documentation](https://reactnative.dev/docs/pressable)
- [Image Documentation](https://reactnative.dev/docs/image)
- [SafeAreaView Documentation](https://reactnative.dev/docs/safeareaview)

### Community Libraries
- [react-native-safe-area-context](https://github.com/th3rdwave/react-native-safe-area-context)
- [expo-image](https://docs.expo.dev/versions/latest/sdk/image/) - Better image component

### Learning Resources
- [React Native Express](https://www.reactnative.express/)
- [React Native School](https://www.reactnativeschool.com/)

---

## Conclusion

These six components form the foundation of React Native development:

1. **View** - The building block for layouts
2. **Text** - Display all text content
3. **Pressable** - Modern, flexible touch handling
4. **TouchableOpacity** - Simple button interactions
5. **Image** - Display images and graphics
6. **SafeAreaView** - Handle device safe areas

Master these components, and you'll be able to build most mobile app UIs. Practice by building small projects and combining these components in different ways!

Happy coding! 🚀
