import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from './pages/Home';
import Details from './pages/Details';
import Form from './pages/Form';
import Header from './components/header';

const Drawer = createDrawerNavigator();

export default function MyDrawer() {
    return (
        <Drawer.Navigator initialRouteName='Home'
            screenOptions={{
                headerTitle: () => <Header />,
                headerTitleAlign: "center",
                headerStyle: { backgroundColor: "#5946b2" },
                headerTintColor: "#fff",
                drawerType: "front",
                drawerStyle: {
                    width: 280
                }
            }}
        >
            <Drawer.Screen name="Home" component={Home} />
            <Drawer.Screen name="Details" component={Details} options={{ drawerItemStyle: { display: "none" } }} />
            <Drawer.Screen name="Form" component={Form} options={{ drawerItemStyle: { display: "none" } }} />
        </Drawer.Navigator>
    );
}