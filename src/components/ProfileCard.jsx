import React from "react";
import doraImage from "../assets/dora.jpg";

const ProfileSection = () => {
  return (
    <section className="profile-section">
      <div className="left">
        <img src={doraImage} alt="프로필" />
        <h2>임류경</h2>
        <p>Frontend Developer</p>
      </div>

      <div className="right">
        <h1>안녕하세요</h1>

        <p className="intro">
          React를 활용한 웹 개발을 좋아하는 개발자입니다.
          <br />
          동국대학교 정보통신공학과 재학 중이며, 웹 앱 개발에 관심이 있습니다.
        </p>

        <div className="info">
          <p>
            <strong>🎓 학교</strong> 동국대학교
          </p>
          <p>
            <strong>📚 전공</strong> 정보통신공학과
          </p>
          <p>
            <strong>💡 관심</strong> 웹 앱 개발, UI/UX
          </p>
        </div>

        <div className="skills">
          <h3>Tech Stack</h3>
          <span>React</span>
          <span>JavaScript</span>
          <span>HTML/CSS</span>
          <span>Ubuntu</span>
        </div>

        <div className="buttons">
          <button>GitHub</button>
          <button>Contact</button>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
