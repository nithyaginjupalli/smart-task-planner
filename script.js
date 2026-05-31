
// ELEMENTS
const startBtn = document.getElementById("startBtn");
const openRoadmap = document.getElementById("openRoadmap");
const backBtn = document.getElementById("backBtn");
const completeBtn = document.getElementById("completeBtn");
const restartBtn = document.getElementById("restartBtn");

const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");
const roadmapPage = document.getElementById("roadmapPage");
const thankYouPage = document.getElementById("thankYouPage");

const username = document.getElementById("username");
const userGoal = document.getElementById("userGoal");

const welcomeText = document.getElementById("welcomeText");
const goalText = document.getElementById("goalText");

const roadmapTitle = document.getElementById("roadmapTitle");
const roadmapList = document.getElementById("roadmapList");

// PAGE SWITCH FUNCTION
function show(page){
    loginPage.style.display="none";
    dashboardPage.style.display="none";
    roadmapPage.style.display="none";
    thankYouPage.style.display="none";

    page.style.display="flex";
}

// ROADMAP GENERATOR (FIXED - ALWAYS 5 POINTS)
function getRoadmap(goal){

    goal = goal.toLowerCase();

    if(goal.includes("english")){
        return [
            "Learn 5 new English words daily",
            "Practice speaking for 15 minutes every day",
            "Watch English videos and repeat sentences",
            "Read simple English articles or stories",
            "Write one short paragraph daily in English"
        ];
    }

    if(goal.includes("python")){
        return [
            "Learn Python basics and syntax",
            "Practice variables and data types",
            "Work with loops and conditions",
            "Build small beginner projects",
            "Upload projects to GitHub"
        ];
    }

    if(goal.includes("web") || goal.includes("html") || goal.includes("css") || goal.includes("javascript")){
        return [
            "Learn HTML structure and tags",
            "Master CSS styling and layouts",
            "Practice JavaScript basics",
            "Build responsive websites",
            "Create portfolio projects"
        ];
    }

    if(goal.includes("ai")){
        return [
            "Learn Python fundamentals",
            "Understand Machine Learning basics",
            "Work with datasets",
            "Build simple AI models",
            "Create AI projects for portfolio"
        ];
    }

    // DEFAULT (ALSO 5 POINTS)
    return [
        "Break your goal into small steps",
        "Create a daily learning schedule",
        "Practice consistently every day",
        "Track your progress weekly",
        "Stay focused and never give up"
    ];
}

// START BUTTON
startBtn.onclick = () => {

    const name = username.value.trim();
    const goal = userGoal.value.trim();

    if(name === "" || goal === ""){
        alert("Please enter name and goal");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("goal", goal);

    welcomeText.innerText = "Hello " + name + " 👋";
    goalText.innerText = goal;

    show(dashboardPage);
};

// OPEN ROADMAP
openRoadmap.onclick = () => {

    const goal = localStorage.getItem("goal");

    roadmapTitle.innerText = goal;

    roadmapList.innerHTML = "";

    const roadmap = getRoadmap(goal);

    roadmap.forEach(step => {
        const li = document.createElement("li");
        li.innerText = step;
        roadmapList.appendChild(li);
    });

    show(roadmapPage);
};

// COMPLETE BUTTON
completeBtn.onclick = () => {
    show(thankYouPage);
};

// BACK BUTTON
backBtn.onclick = () => {
    show(dashboardPage);
};

// RESTART
restartBtn.onclick = () => {
    localStorage.clear();
    username.value = "";
    userGoal.value = "";
    show(loginPage);
};

// AUTO LOGIN
window.onload = () => {

    const name = localStorage.getItem("name");
    const goal = localStorage.getItem("goal");

    if(name && goal){
        username.value = name;
        userGoal.value = goal;

        welcomeText.innerText = "Hello " + name + " 👋";
        goalText.innerText = goal;

        show(dashboardPage);
    }
    else{
        show(loginPage);
    }
};