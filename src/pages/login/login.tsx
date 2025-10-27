import { useState } from "react";
import {
  IonPage,
  IonContent,
  IonList,
  IonItem,
  IonInput,
  IonButton,
  IonHeader,
  IonToolbar,
  IonTitle,
} from "@ionic/react";


import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { useHistory } from "react-router";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const history = useHistory();

  const handleEmailChange = (e: Event) => {
    const target = e.target as HTMLIonInputElement;
    console.log('Email input clicked');
    const value = target.value?.toString() ?? "";
    console.log('Email changed:', value);
    setEmail(value);
  };

  const handlePasswordChange = (e: Event) => {
    const target = e.target as HTMLIonInputElement;
    console.log('Password input clicked');
    const value = target.value?.toString() ?? "";
    console.log('Password changed:', value ? '****' : 'empty');
    setPassword(value);
  };

  const login = async () => {
    console.log('Login attempted with email:', email);
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
      history.push("/tab1"); // Redirecting to tab1 since it exists
      console.log('Login successful');
    } catch (err) {
      console.error('Login error:', err);
      alert(err instanceof Error ? err.message : 'An error occurred during login');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Login</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonInput
              label="Email"
              labelPlacement="floating"
              placeholder="Enter email"
              type="email"
              value={email}
              onIonChange={handleEmailChange}
              fill="solid"
              required
            />
          </IonItem>
          <IonItem>
            <IonInput
              label="Password"
              labelPlacement="floating"
              placeholder="Enter password"
              type="password"
              value={password}
              onIonChange={handlePasswordChange}
              fill="solid"
              required
            />
          </IonItem>
        </IonList>
        <div className="ion-padding">
          <IonButton expand="block" onClick={login} strong={true}>
            Login
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
