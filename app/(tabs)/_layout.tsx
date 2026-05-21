import { tabs } from "@/constants/data";
import clsx from "clsx";
import { Image } from "expo-image";
import { Tabs } from "expo-router";
import { View } from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";

const TabLayout = () => {
    const insets = useSafeAreaInsets();
    const TabIcon = ({ focused, icon }: TabIconProps) => {
        return (
            <View className="tabs-icon">
                <View className={clsx('tabs-pill', focused && 'tabs-active')}>
                    <Image source={icon} className="tabs-glyph"></Image>
                </View>
            </View>
        );
    };

    return (
        <Tabs screenOptions={{ headerShown: false , tabBarShowLabel: false, tabBarStyle: {
            position: 'absolute',
            Math.max(insets.bottom, )
        }}} initialRouteName="index">
            {tabs.map((tab) => (
                <Tabs.Screen
                    key={tab.name}
                    name={tab.name}
                    options={{
                        title: tab.title,
                        tabBarIcon: ({ focused }) => 
                            <TabIcon focused={focused} icon={tab.icon} />
                    }}
                />
                
            ))}
            <Tabs.Screen
                name="subscriptions/[id]"
                options={{ href: null }}
            />
        </Tabs>
    )
}

export default TabLayout