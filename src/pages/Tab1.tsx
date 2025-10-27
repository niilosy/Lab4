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
          <IonTitle>Creek</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
          <IonImg
    src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800"
    style={{ display: "block", margin: "20px auto", maxWidth: "80%" }}
  />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
