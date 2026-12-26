// Edit everything about your portfolio here.
export const profile={name:'Abis',roles:['Full Stack Developer','AI/ML Enthusiast','Software Developer'],
 email:'',github:'',linkedin:'',resume:'' /* put resume.pdf in /public and set '/resume.pdf' */}
export const about=[
 ['Introduction','I’m Abis, a full stack developer with a strong interest in AI and machine learning.'],
 ['Passion','I enjoy turning ideas into software that people can actually use.'],
 ['Full stack','Building interfaces in React, APIs in Node.js and Express, and data layers in MongoDB and MySQL.'],
 ['AI and ML','Exploring machine learning and deep learning with Python.'],
 ['Learning journey','Always learning. Edit this with your own milestones.']]
// level: leave null to hide, or set 0-100 yourself
const s=(...n)=>n.map(name=>({name,level:null}))
export const skills={Frontend:s('HTML','CSS','JavaScript','React'),Backend:s('Node.js','Express'),Database:s('MongoDB','MySQL'),Programming:s('Python','JavaScript'),'AI/ML':s('Python','Machine Learning','Deep Learning')}
export const projects=[
 {title:'Placeholder: web app',category:'Full Stack',text:'Replace with your project description.',tags:['React','Node.js','MongoDB'],image:'',github:'',demo:''},
 {title:'Placeholder: ML model',category:'AI/ML',text:'Replace with your project description.',tags:['Python','Machine Learning'],image:'',github:'',demo:''},
 {title:'Placeholder: dashboard',category:'Full Stack',text:'Replace with your project description.',tags:['React','Express','MySQL'],image:'',github:'',demo:''}]
export const timeline=['Education','Certification','Internship','Experience'].map(type=>({type,title:`Add your ${type.toLowerCase()}`,place:'Organisation',period:'Dates'}))
