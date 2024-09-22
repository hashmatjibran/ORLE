
import "../homepageCss/homeText.css";
import { Typewriter } from "react-simple-typewriter";

export default function HomeText() {
  return (
    <div className="me-4">
      <h1>
        Creating <span className="redText">software solutions</span> that not
        only serve technology but the <span className="redText">humans &nbsp;</span>
        behind it.
        <br />
        <span className="d-inline">
        <Typewriter
          words={[
            "Website Development",
            "Mobile App Development",
            "HRM Software Development",
            "Office Management Softwares",
          ]}
          loop={false}
          cursor
          cursorStyle="_"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1000}
        />
        </span>
        <br />
      </h1>
      <h2 >
        We understand that ONE SIZE does not FIT ALL when it comes to your
        software needs. That’s why 50+ customers rely on ORLe's software
        solutions.
      </h2>
    </div>
  );
}
