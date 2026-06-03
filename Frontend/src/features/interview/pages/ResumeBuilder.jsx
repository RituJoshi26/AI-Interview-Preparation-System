import React, { useState } from "react";
import "../style/ResumeBuilder.scss";

const ResumeBuilder = () => {
  const [form, setForm] = useState({
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
    targetJob: "",
    includePhoto: false,
    layout: "single",

    skills: [""],
    languages: [""],

    education: [
      {
        degree: "",
        university: "",
        specialization: "",
        startYear: "",
        endYear: "",
        cgpa: "",
      },
    ],

    experience: [
      {
        company: "",
        role: "",
        startDate: "",
        endDate: "",
        responsibilities: "",
      },
    ],

    projects: [
      {
        title: "",
        description: "",
        technologies: "",
        github: "",
        demo: "",
      },
    ],

    certifications: [
      {
        name: "",
        organization: "",
        issueDate: "",
      },
    ],

    internships: [
      {
        organization: "",
        role: "",
        duration: "",
        responsibilities: "",
      },
    ],

    achievements: [
      {
        title: "",
        year: "",
        description: "",
      },
    ],
  });
  const addEducation = () => {
    setForm({
      ...form,
      education: [
        ...form.education,
        {
          degree: "",
          university: "",
          specialization: "",
          startYear: "",
          endYear: "",
          cgpa: "",
        },
      ],
    });
  };
  const updateEducation = (index, field, value) => {
    const updated = [...form.education];

    updated[index][field] = value;

    setForm({
      ...form,
      education: updated,
    });
  };
  const updateField = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });
  };
  const addExperience = () => {
    setForm({
      ...form,
      experience: [
        ...form.experience,
        {
          company: "",
          role: "",
          startDate: "",
          endDate: "",
          responsibilities: "",
        },
      ],
    });
  };
  const updateExperience = (index, field, value) => {
    const updated = [...form.experience];

    updated[index][field] = value;

    setForm({
      ...form,
      experience: updated,
    });
  };
  const addProject = () => {
    setForm({
      ...form,
      projects: [
        ...form.projects,
        {
          title: "",
          description: "",
          technologies: "",
          github: "",
          demo: "",
        },
      ],
    });
  };
  const addCertification = () => {
    setForm({
      ...form,
      certifications: [
        ...form.certifications,
        {
          name: "",
          organization: "",
          issueDate: "",
        },
      ],
    });
  };
  const addInternship = () => {
    setForm({
      ...form,
      internships: [
        ...form.internships,
        {
          organization: "",
          role: "",
          duration: "",
          responsibilities: "",
        },
      ],
    });
  };
  const addAchievement = () => {
    setForm({
      ...form,
      achievements: [
        ...form.achievements,
        {
          title: "",
          description: "",
          year: "",
        },
      ],
    });
  };

  const updateProject = (index, field, value) => {
    const updated = [...form.projects];

    updated[index][field] = value;

    setForm({
      ...form,
      projects: updated,
    });
  };

  const updateCertification = (index, field, value) => {
    const updated = [...form.certifications];

    updated[index][field] = value;

    setForm({
      ...form,
      certifications: updated,
    });
  };

  const updateInternship = (index, field, value) => {
    const updated = [...form.internships];

    updated[index][field] = value;

    setForm({
      ...form,
      internships: updated,
    });
  };

  const updateAchievement = (index, field, value) => {
    const updated = [...form.achievements];

    updated[index][field] = value;

    setForm({
      ...form,
      achievements: updated,
    });
  };
  const generateResume = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/interview/custom-resume",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        },
      );

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;
      a.download = "resume.pdf";
      a.click();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="resume-builder">
      <div className="resume-card">
        <h1>ATS Resume Builder</h1>
        <p>Create professional ATS-friendly resumes</p>

        {/* PERSONAL INFO */}

        <section>
          <h2>Personal Information</h2>

          <input
            name="fullName"
            placeholder="Full Name"
            onChange={updateField}
          />

          <input
            name="title"
            placeholder="Professional Title"
            onChange={updateField}
          />

          <input name="email" placeholder="Email" onChange={updateField} />

          <input name="phone" placeholder="Phone" onChange={updateField} />

          <input
            name="location"
            placeholder="Location"
            onChange={updateField}
          />

          <input
            name="linkedin"
            placeholder="LinkedIn URL"
            onChange={updateField}
          />

          <input
            name="github"
            placeholder="GitHub URL"
            onChange={updateField}
          />

          <input
            name="portfolio"
            placeholder="Portfolio Website"
            onChange={updateField}
          />
        </section>

        {/* SUMMARY */}

        <section>
          <h2>Professional Summary</h2>

          <textarea
            rows="5"
            name="summary"
            placeholder="Write professional summary"
            onChange={updateField}
          />
        </section>

        {/* TARGET JOB */}

        <section>
          <h2>Target Job</h2>

          <textarea
            rows="5"
            name="targetJob"
            placeholder="Paste Job Description"
            onChange={updateField}
          />
        </section>

        {/* SKILLS */}

        <section>
          <h2>Skills</h2>

          <textarea
            rows="5"
            placeholder="Python, SQL, Pandas, React..."
            onChange={(e) =>
              setForm({
                ...form,
                skills: e.target.value.split(",").map((s) => s.trim()),
              })
            }
          />
        </section>

        {/* EDUCATION */}

        <section>
          <h2>Education</h2>

          {form.education.map((edu, index) => (
            <div key={index} className="group-card">
              <input
                placeholder="Degree"
                value={edu.degree}
                onChange={(e) =>
                  updateEducation(index, "degree", e.target.value)
                }
              />

              <input
                placeholder="University"
                value={edu.university}
                onChange={(e) =>
                  updateEducation(index, "university", e.target.value)
                }
              />

              <input
                placeholder="Specialization"
                value={edu.specialization}
                onChange={(e) =>
                  updateEducation(index, "specialization", e.target.value)
                }
              />

              <input
                placeholder="Start Year"
                value={edu.startYear}
                onChange={(e) =>
                  updateEducation(index, "startYear", e.target.value)
                }
              />

              <input
                placeholder="End Year"
                value={edu.endYear}
                onChange={(e) =>
                  updateEducation(index, "endYear", e.target.value)
                }
              />

              <input
                placeholder="CGPA"
                value={edu.cgpa}
                onChange={(e) => updateEducation(index, "cgpa", e.target.value)}
              />
            </div>
          ))}

          <button type="button" className="add-btn" onClick={addEducation}>
            + Add Education
          </button>
        </section>

        {/* EXPERIENCE */}

        <section>
          <h2>Work Experience</h2>

          {form.experience.map((exp, index) => (
            <div key={index} className="group-card">
              <input
                placeholder="Company Name"
                value={exp.company}
                onChange={(e) =>
                  updateExperience(index, "company", e.target.value)
                }
              />

              <input
                placeholder="Role"
                value={exp.role}
                onChange={(e) =>
                  updateExperience(index, "role", e.target.value)
                }
              />

              <input
                placeholder="Start Date"
                value={exp.startDate}
                onChange={(e) =>
                  updateExperience(index, "startDate", e.target.value)
                }
              />

              <input
                placeholder="End Date"
                value={exp.endDate}
                onChange={(e) =>
                  updateExperience(index, "endDate", e.target.value)
                }
              />

              <textarea
                rows="4"
                placeholder="Responsibilities & Achievements"
                value={exp.responsibilities}
                onChange={(e) =>
                  updateExperience(index, "responsibilities", e.target.value)
                }
              />
            </div>
          ))}

          <button className="add-btn" onClick={addExperience}>
            + Add Experience
          </button>
        </section>

        {/* PROJECTS */}
        <section>
          <h2>Projects</h2>

          {form.projects.map((project, index) => (
            <div key={index} className="group-card">
              <input
                placeholder="Project Title"
                value={project.title}
                onChange={(e) => updateProject(index, "title", e.target.value)}
              />

              <textarea
                rows="4"
                placeholder="Description"
                value={project.description}
                onChange={(e) =>
                  updateProject(index, "description", e.target.value)
                }
              />

              <input
                placeholder="Technologies Used"
                value={project.technologies}
                onChange={(e) =>
                  updateProject(index, "technologies", e.target.value)
                }
              />

              <input
                placeholder="Github Link"
                value={project.github}
                onChange={(e) => updateProject(index, "github", e.target.value)}
              />

              <input
                placeholder="Live Demo"
                value={project.demo}
                onChange={(e) => updateProject(index, "demo", e.target.value)}
              />
            </div>
          ))}

          <button className="add-btn" onClick={addProject}>
            + Add Project
          </button>
        </section>

        <section>
          <h2>Certifications</h2>

          {form.certifications.map((cert, index) => (
            <div key={index} className="group-card">
              <input
                placeholder="Certification Name"
                value={cert.name}
                onChange={(e) =>
                  updateCertification(index, "name", e.target.value)
                }
              />

              <input
                placeholder="Organization"
                value={cert.organization}
                onChange={(e) =>
                  updateCertification(index, "organization", e.target.value)
                }
              />

              <input
                placeholder="Issue Date"
                value={cert.issueDate}
                onChange={(e) =>
                  updateCertification(index, "issueDate", e.target.value)
                }
              />
            </div>
          ))}

          <button className="add-btn" onClick={addCertification}>
            + Add Certification
          </button>
        </section>
        <section>
          <h2>Internships</h2>

          {form.internships.map((internship, index) => (
            <div key={index} className="group-card">
              <input
                placeholder="Organization"
                value={internship.organization}
                onChange={(e) =>
                  updateInternship(index, "organization", e.target.value)
                }
              />

              <input
                placeholder="Role"
                value={internship.role}
                onChange={(e) =>
                  updateInternship(index, "role", e.target.value)
                }
              />

              <input
                placeholder="Duration"
                value={internship.duration}
                onChange={(e) =>
                  updateInternship(index, "duration", e.target.value)
                }
              />

              <textarea
                rows="4"
                placeholder="Responsibilities"
                value={internship.responsibilities}
                onChange={(e) =>
                  updateInternship(index, "responsibilities", e.target.value)
                }
              />
            </div>
          ))}

          <button className="add-btn" onClick={addInternship}>
            + Add Internship
          </button>
        </section>
        <section>
          <h2>Achievements</h2>

          {form.achievements.map((achievement, index) => (
            <div key={index} className="group-card">
              <input
                placeholder="Achievement Title"
                value={achievement.title}
                onChange={(e) =>
                  updateAchievement(index, "title", e.target.value)
                }
              />

              <input
                placeholder="Year"
                value={achievement.year}
                onChange={(e) =>
                  updateAchievement(index, "year", e.target.value)
                }
              />

              <textarea
                rows="4"
                placeholder="Description"
                value={achievement.description}
                onChange={(e) =>
                  updateAchievement(index, "description", e.target.value)
                }
              />
            </div>
          ))}

          <button className="add-btn" onClick={addAchievement}>
            + Add Achievement
          </button>
        </section>

        <button className="resume-generate-btn" onClick={generateResume}>
          Generate Resume
        </button>
      </div>
    </div>
  );
};

export default ResumeBuilder;
