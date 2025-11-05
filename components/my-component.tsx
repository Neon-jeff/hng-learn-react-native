import { View, Text,Button } from 'react-native'
import React from 'react'

interface MyComponentProps {
    title: string;
    isActive: boolean;
    count?: number 
}

const MyComponent = ({title,isActive,count}: MyComponentProps) => {

  return (
    <View>
      <Text>{title}</Text>
      <Text>{isActive ? "Active" : "Inactive"}</Text>
      {count !== undefined && <Text>Count: {count}</Text>}
      <Button title="Click Me" onPress={() => alert("Button Pressed")} />
    </View>
  )
}

export default MyComponent