import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonImg
} from "@ionic/react";

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>City</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
          <IonImg
  src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800"
  style={{ display: "block", margin: "20px auto", maxWidth: "80%" }}
/>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
