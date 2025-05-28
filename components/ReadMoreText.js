import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export function ReadMoreText({ text, textStyle, linkStyle }) {
    const [expanded, setExpended] = useState(false)
    const [showReadMore, setShowReadMore] = useState(false)
    const handleLayoutChange = (e) => {
        if (e.nativeEvent.lines.length > 3)
            setShowReadMore(true)
    }
    return (
        <View>
            <Text style={textStyle} numberOfLines={expanded ? 0 : 3} onTextLayout={handleLayoutChange}>{text}</Text>
            {showReadMore &&
                <TouchableOpacity onPress={() => setExpended(prev => !prev)}>
                    <Text style={linkStyle}>{expanded ? 'Read Less' : 'Read More'}</Text>
                </TouchableOpacity>
            }
        </View>
    )
}