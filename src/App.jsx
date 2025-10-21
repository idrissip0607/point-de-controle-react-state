import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "Himra",
        bio: "Artiste Rap Ivoire",
        imgSrc: "https://i.scdn.co/image/ab67616d0000b27328d90625e5632ea898b89fdc",
        profession: "Artiste , rappeur",
      },
      show: false,
      timeSinceMount: 0,
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleProfile = () => {
    this.setState((prev) => ({ show: !prev.show }));
  };

  render() {
    const { person, show, timeSinceMount } = this.state;

    return (
      <div className="App">
        <h1>🧪 Point de contrôle React - Composant Classe</h1>
        <button onClick={this.toggleProfile}>
          {show ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {show && (
          <div style={{ marginTop: "20px" }}>
            <img src={person.imgSrc} alt="Profil" />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <p>
              <strong>Profession :</strong> {person.profession}
            </p>
          </div>
        )}

        <p>⏱️ Temps écoulé depuis le montage : {timeSinceMount} secondes</p>
      </div>
    );
  }
}

export default App;
