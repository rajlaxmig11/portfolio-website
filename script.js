const projects = [
{
title:"Portfolio Website",
description:"Personal portfolio website built using HTML, CSS and JavaScript."
},
{
title:"Student Management System",
description:"A system to manage student records and information."
},
{
title:"Cloud Learning Project",
description:"Learning cloud concepts and deployment basics."
}
];

const projectDiv = document.getElementById("projects");

projects.forEach(project => {
projectDiv.innerHTML += `
<div class="project-card">
<h3>${project.title}</h3>
<p>${project.description}</p>
</div>
`;
});