import { Redirect } from 'expo-router';

export default function Index() {
  // Redirigimos a la carpeta dashboard, pantalla home
  return <Redirect href="/dashboard/home" />;
}