import Navigation from './Navigation';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

export default function App() {
    return <Navigation/>;
};
//Direct link to Loginscreen after entry where: 
//Index-> App(This one)-> Navigation.js -> LoginScreen.jsx
//Navigation is separate

//npx to start