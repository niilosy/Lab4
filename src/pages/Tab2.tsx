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
          <IonTitle>Beach</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
          <IonImg
    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
    style={{ display: "block", margin: "20px auto", maxWidth: "80%" }}
  />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;