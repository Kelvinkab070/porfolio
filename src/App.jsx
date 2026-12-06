import React from "react";
import { useState, useEffect } from "react";
import { delay, easeInOut, hover, motion, scale, transform } from "framer-motion";
import git from "./assets/gitHubz.png";
import x from "./assets/x.png";
import linkden from "./assets/linked.png";
import facebook from "./assets/facebook.png";
import alien from "./assets/Alien.jpeg";
import react from "./assets/react.svg";
import javaScript from "./assets/js.png";
import tailwind from "./assets/tailwind.png";
import html from "./assets/html.png";
import css from "./assets/css.png";
import Git from "./assets/gitOrange.png";
import node from "./assets/nodejs.png";
import development from "./assets/development.png";
import uiux from "./assets/social.png";
import consulting from "./assets/consultant.png";
import perform from "./assets/charging.png";
import laptop from "./assets/laptop.jpeg";
import todolist from "./assets/todolist.png";
import weather from "./assets/weatherimg.png";
import learning from "./assets/learningapp.png";
import map from "./assets/map.png";
import phone from "./assets/phone.png";
import email from "./assets/new-email.png";
import contact from "./assets/contact-us.png";
import arrow from "./assets/up-arrow.png";
import home from "./assets/homeIcon.svg";
import contactIcon from "./assets/contactIcon.svg";
import about from "./assets/aboutIcon.svg";
import project from "./assets/projectIcon.svg";
import darkModeIcon from "./assets/darkMode.svg";
import lightMode from "./assets/lightMode.svg";
import verified from './assets/verified.svg';

const variantNav = {
      hidden:{
            y:100,
            opacity:0,
      },
      visible:{
            y:0,
            opacity:1,
            transition:{
                  type:"spring",
                  delay:1.5,
                  duration:1.5
            }
      }
}
const variantHeroP ={
      hidden:{
            opacity:0
      },
      visible:{
            opacity:1,
            transition:{
                  type:"spring",
                  delay:1,
                  duration:1.5
            }
      }
}





const App = () => {

  const [darkMode, setDarkMode] = useState(true);
  
  function toggleDarkMode() {
     setDarkMode(!darkMode);
  }

 useEffect(() => {
  document.body.classList.toggle('darkMode', darkMode);
  document.body.classList.toggle('lightMode', !darkMode);
}, [darkMode]);


  const current = new Date();
  const today = current.getFullYear();

  return (
    <div className="App">
      {/* ========== navbar ========== */}
   <div className="navHome">
      <motion.nav className="navbar"
           variants={variantNav}
           initial="hidden"
           animate="visible"
       >
        <div class="flex align-center logoHome">
          <h1 className="logo">
            A <span className="logo2">A</span>
          </h1>
          <div className="logo3">
            <p>Abiodun.dev </p>
          </div>
        </div>
  
        <ul className="Nav_linkz">
          <a className="home" href="#home"> Home</a>
          <a className="otherLink" href="#about">About</a>
          <a className="otherLink" href="#skill">Skill</a>
          <a className="otherLink" href="#project">Project</a>
          <a className="otherLink" href="#contact"> Contact</a>
        </ul>
        <button className="darkModeBTN" onClick={toggleDarkMode}>
          {darkMode ? <img src={lightMode} alt="Light Mode" /> : <img src={darkModeIcon} alt="Dark Mode" />}
        </button>
        <motion.button
          whileHover={{
                  scale:1.1,
                  textShadow: "0px 0px 4px #fff",
                  boxShadow: "0px 0px 8px #fff",
                  transition:{
                    duration:0.4,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease:"easeInOut"
                  }
          }}
         className="btnNav"> <a href="#contact">Hire Me</a></motion.button>
      </motion.nav>
    </div>

      {/* <========== Hero Section ==========> */}
      <div className="hero_section" id="home">
        <section className="hero">
          <motion.div
            initial={{ x: "-100vw" }}
            animate={{ x: 0 }}
            transition={{ type: "spring", delay: 0.1, duration: 1.5 }}
          >
            <p className="hello_Hero">Hello, I'm 😎</p>
          </motion.div>
          <motion.div
              initial={{opacity:0}}
              animate={{opacity:1}}
              transition={{type:"tween", delay:1, duration:2}}
          >
            <h1 className="hero_h1" clas="max-sm:hidden" >Abiodun Ayodele.. </h1>
            <h1 className="hero_h11">Frontend Developer</h1>
          </motion.div>
          <motion.div className="hero_p"
              variants={variantHeroP}
              initial="hidden"
              animate="visible"
          >
            <p>I build clean, performat, and accessible web experiences</p>
            <p>focused on React, Javascript and mordern web technologies</p>
          </motion.div>
          <motion.div className="heroBTN"
             variants={variantHeroP}
              initial="hidden"
              animate="visible"
          >
            <button className="hero_btn">
              <a href="">View My Projects</a>
            </button>
            <button className="hero_btn2">Download CV</button>
          </motion.div>
          <motion.div className="hero_medial"
               initial={{ x: "100vw" }}
             animate={{ x: 0 }}
             transition={{
                type: "spring",
                delay: 1.5,
                duration: 3.5,
                stiffness: 140,
            }}
          >
            <a href="https://github.com/Kelvinkab070"> 
               <img className="img" src={git} alt="#GitHub" />
            </a>
            <a href="https://www.linkedin.com/in/abiodun-ayodele-76657327a/"> 
               <img className="img" src={linkden} alt="#Linkden" />
            </a>
            <a href="https://x.com/AbiodunOLa_k">
               <img className="img" src={x} alt="#Twitter" />
            </a>
            <a href="https://web.facebook.com/kelvinkab070"> 
                <img className="img" src={facebook} alt="#facebook" />
            </a>
          </motion.div>
        </section>
        <motion.div
           drag
           dragConstraints={{left:0, right:0, bottom:0, top:0}}
           dragElastic={0.8}
        >
          <img className="alien" src={alien} alt="" />
        </motion.div>
      </div>

      {/* <========== Hero Section Mobile ==========> */}
      <div className="hero_section_mobile" id="home">
        <section className="hero_mobile">
           
           <div className="hero_mobile_header">
                 <img src={alien} alt="" />
                 <div className="hero_mobile_header_text">
                   <h2 className="hero_h2_mobile" >Abiodun AS </h2>
                   <img src={verified} alt="Verified" />
                 </div>
                 
           </div>

          <motion.div
              initial={{opacity:0}}
              animate={{opacity:1}}
              transition={{type:"tween", delay:1, duration:2}}
            >
            <div className="hellofrontend" >
              <h1>Frontend Developer  </h1>
            </div>  
          </motion.div>
          <motion.div className="hero_p_mobile"
              variants={variantHeroP}
              initial="hidden"
              animate="visible"
          >
            <p>I build clean, performat, and accessible web experiences</p>
            <p>focused on React, Javascript and mordern web technologies</p>
          </motion.div>
          <motion.div className="heroBTN"
             variants={variantHeroP}
              initial="hidden"
              animate="visible"
          >
            <button className="hero_btn">
              <a href="">View My Projects</a>
            </button>
            <button className="hero_btn2">Download CV</button>
          </motion.div>
          <motion.div className="hero_medial"
               initial={{ x: "100vw" }}
             animate={{ x: 0 }}
             transition={{
                type: "spring",
                delay: 1.5,
                duration: 3.5,
                stiffness: 140,
            }}
          >
            <a href="https://github.com/Kelvinkab070"> 
               <img className="img" src={git} alt="#GitHub" />
            </a>
            <a href="https://www.linkedin.com/in/abiodun-ayodele-76657327a/"> 
               <img className="img" src={linkden} alt="#Linkden" />
            </a>
            <a href="https://x.com/AbiodunOLa_k">
               <img className="img" src={x} alt="#Twitter" />
            </a>
            <a href="https://web.facebook.com/kelvinkab070"> 
                <img className="img" src={facebook} alt="#facebook" />
            </a>
          </motion.div>
        </section>
      </div>

      {/* ========== About me ========== */}
      <motion.section id="about" className="aboutMe"
           initial={{opacity:0, y:100}}
           whileInView={{opacity:1, y:0}}
           viewport={{once:true, amount:0.3}}
           transition={{duration:1}}
      >
        <div className="about_deta">
          <motion.h3
            className="about"
            initial={{ x: "-100vw" }}
            animate={{ x: 0 }}
            transition={{ type: "spring", delay: 0.1, duration: 1.5 }}
          >
            About Me
          </motion.h3>
          <p className="about_p">Turning Ideals Into Powerful Web Solutions</p>
          <p className="about_p1">
            I'm a passionate Frontend Developer with a strong interest in modern
            technologies. I loce creating beautiful and responsive websites that
            solve real-world problems and deliver great user experience
          </p>
          <button className="About_learn">Learn More</button>
        </div>

        {/* ========== MY SKILLS ========== */}
        <div id="skill" className="myskill">
          <h3 className="skills_h3">My Skills</h3>
          <h2 className="skills_h2">Technologies I work With</h2>
          <div className="allSkills">
            <div className="skills">
              <img src={react} alt="" />
              <p>React</p>
            </div>
            <div className="skills">
              <img src={javaScript} alt="" />
              <p>Javascript</p>
            </div>
            <div className="skills">
              <img src={tailwind} alt="" />
              <p>Tailwind</p>
            </div>
            <div className="skills">
              <img src={html} alt="" />
              <p>HTML5</p>
            </div>
            <div className="skills">
              <img src={css} alt="" />
              <p>CSS3</p>
            </div>
            <div className="skills">
              <img src={Git} alt="" />
              <p>Git</p>
            </div>
            <div className="skills">
              <img src={node} alt="" />
              <p>Node.js</p>
            </div>
            <div className="skills">
              <img src={git} alt="" />
              <p>GitHub</p>
            </div>
          </div>

        </div>
      </motion.section>

      {/* ========== MY SERVICE ========== */}

      <motion.section id="" className="myService"
          initial={{opacity:0, y:100}}
           whileInView={{opacity:1, y:0}}
           viewport={{once:true, amount:0.3}}
           transition={{duration:1, delay:0.5}}
      >
        <p className="myS_p">My Service</p>
        <h1 className="myService_H1">What I Offer</h1>
        <div className="mySkill_page">
          <div className="service_grid">
            <img src={development} alt="" />
            <h2>Web Development</h2>
            <p>Modern and responsive websites.</p>
          </div>
          <div className="service_grid">
            <img src={uiux} alt="" />
            <h2>UI/UX Design</h2>
            <p>Beautiful and user friendly.</p>
          </div>
          <div className="service_grid">
            <img src={perform} alt="" />
            <h2>Performance Optimization</h2>
            <p>fast and optimized web applications.</p>
          </div>
          <div className="service_grid">
            <img src={consulting} alt="" />
            <h2>Tech Consulting</h2>
            <p>Expert advice on your web projects.</p>
          </div>
          <img className="image" src={laptop} alt="" />
        </div>
      </motion.section>

      {/* <=============== FEATURED PROJECTS ===============> */}
      <section id="project" className="project_parent">
        <h1>My projects</h1>
        <h3>Featured Projects</h3>
        <p>some of my recent work.</p>
        <div className="projects_flex">
          <div className="project_d1">
            <a href="https://weatherapp-lake-tau.vercel.app/">
              <img src={weather} alt="" />
            </a>
            <div className="live_flex">
              <div>
                <h2>Weather App</h2>
                <p>A real-time weather App using openWeather API</p>
              </div>
              <motion.div className="Applive_demo"
                          whileHover={{
                          scale:1.1,
                          boxShadow: "0px 0px 8px #fff",
                          transition:{
                            duration:0.2,
                            ease:"easeInOut"
                          }
                  }}
              >
                <a href="https://weatherapp-lake-tau.vercel.app/">Live Demo</a>
              </motion.div>
            </div>
          </div>
          <div className="project_d1">
            <a href="https://todo-list-mylist.vercel.app/">
              <img src={todolist} alt="" />
            </a>
            <div className="live_flex">
              <div>
                <h2>Todo App</h2>
                <p>A simple and interactive todo list app.</p>
              </div>
              <motion.div className="Applive_demo"
                         whileHover={{
                          scale:1.1,
                          boxShadow: "0px 0px 8px #fff",
                          transition:{
                            duration:0.2,
                            ease:"easeInOut"
                          }
                  }}
              >
                <a href="https://todo-list-mylist.vercel.app/">Live Demo</a>
              </motion.div>
            </div>
          </div>
          <div className="project_d1">
            <a href="https://learningapp-black.vercel.app/">
              <img src={learning} alt="" />
            </a>
            <div className="live_flex">
              <div>
                <h2>Learning App</h2>
                <p>A simple A, B, C, ...Z leaning app for children</p>
              </div>
              <motion.div className="Applive_demo"
                     whileHover={{
                          scale:1.1,
                          boxShadow: "0px 0px 8px #fff",
                          transition:{
                            duration:0.2,
                            ease:"easeInOut"
                          }
                  }}
              >
                <a href="https://learningapp-black.vercel.app/">Unfinished</a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* <============ CONTACT ME =============> */}
      <section id="contact" className="sectionContain">
        <h1 className="Contact-BTN">Contact Me</h1>
        <div className="contact-me">
          <div className="contactExprience">
            <div className="E-style">
              <p className="E">E</p>
              <div className="di"></div>
              <p className="e">x</p>
              <div className="dii"></div>
              <p className="e">p</p>
              <div className="di"></div>
            </div>
            <div class="flex flex-col gap-1.5">
              <h1>My Experience</h1>
              <p>2025-present Frontend Development(@larvaTech Academy)</p>
              <p>2022-2024 exploring Web Development, Web3 & Modern Tech</p>
            </div>
          </div>

          <div className="contact">
            <div class="flex gap-2">
              <img className="contact_logo" src={contact} alt="" />
              <h1>Contact Me</h1>
            </div>
            <p>Let's work together! Feel free to reach out.</p>
            <section className="cnt-sec">
              <div class="flex-col flex gap-2">
                <div class="flex gap-3">
                  <img className="contact_logo" src={email} alt="" />
                  <a href="https://mail.google.com/mail/u/0/#inbox?compose=new">
                    ayodeleabiodun070@gmail.com
                  </a>
                </div>
                <section className="contact-SEC">
                  <div class="flex flex-col gap-2">
                    <div class="flex gap-3">
                      <img className="contact_logo" src={phone} alt="" />
                      <p className="contactPp">+234 9035950111</p>
                    </div>
                    <div class="flex gap-3">
                      <img className="contact_logo" src={map} alt="" />
                      <p class="contactPp">Ibadan, Nigeria</p>
                    </div>
                  </div>
                  <motion.div className="sendMessage"
                     animate={{
                          scale:1.1,
                          textShadow: "0px 0px 4px #fff",
                          boxShadow: "0px 0px 8px #fff",
                          transition:{
                            duration:0.4,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            ease:"easeInOut"
                           }
                        }}
                          >
                            <a href="https://wa.me/2349035950111">Send Message</a>
                  </motion.div>
                </section>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* <============= FOOTER =============> */}
      <footer className="footer">
        <div>
          <section className="footsec">
            <div class="flex align-center logoHome">
              <h1 className="logo">
                A <span className="logo2">A</span>
              </h1>
              <div className="logo3">
                <p>Abiodun.dev </p>
              </div>
            </div>
            <div></div>
            <p className="footsecPP">Build Better. innovate Bigger!!</p>
          </section>
        </div>

        <div className="footer_medial">
          <a href="https://github.com/Kelvinkab070">
            <img className="img" src={git} alt="#GitHub" />
          </a>
          <a href="https://www.linkedin.com/in/abiodun-ayodele-76657327a/">
            <img className="img" src={linkden} alt="#Linkden" />
          </a>
          <a href="https://x.com/AbiodunOLa_k">
            <img className="img" src={x} alt="#Twitter" />
          </a>
          <a href="https://web.facebook.com/kelvinkab070">
            <img className="img" src={facebook} alt="#facebook" />
          </a>
        </div>

        <div className="footerDatearrow">
          <p>© {today} Abiodun Ayodele. All rights reserved</p>
          <a href="#home" className="footerBTN">
            <img style={{ width: "20px" }} src={arrow} alt="" />
          </a>
        </div>
      </footer>

      <section className="mobile_nav">
           <motion.div
              className="mobile_linkz"
              initial={{ x: "100vw" }}
              animate={{ x: 0 }}
              transition={{
                type: "spring",
                delay: 1.5,
                duration: 3.5,
                stiffness: 140,
                 }}
        >
        <a className="home_link" href="#home"> <img src={home} alt="Home" /> </a>
        <a className="linkz" href="#about"> <img src={about} alt="About" /> </a>
        <a className="linkz" href="#project"> <img src={project} alt="Project" /> </a>
        <a className="linkz" href="#contact"> <img src={contactIcon} alt="Contact" /> </a>
      </motion.div>
      </section>
    </div>
  );
};

export default App;
