import React from "react";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";

const Reports = () => {
  const { reports } = useInterview();

  const navigate = useNavigate();
  // ADD THIS FUNCTION inside Reports component

  const handleDeleteReport = async (e, reportId) => {
    e.stopPropagation();

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this interview plan?",
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/interview/${reportId}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      if (response.ok) {
        window.location.reload();
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #0f172a, #111827, #1e293b)",
        padding: "40px 24px",
        color: "white",
      }}
    >
      {/* Header */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto 40px auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "800",
              marginBottom: "12px",
            }}
          >
            My{" "}
            <span
              style={{
                backgroundColor: "#ff2d78",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Interview Plans
            </span>
          </h1>

          <p
            style={{
              color: "#94a3b8",
              fontSize: "1.05rem",
              maxWidth: "600px",
              lineHeight: "1.7",
            }}
          >
            View and manage all your previously generated AI-powered interview
            strategies and reports.
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          style={{
            padding: "12px 20px",
            borderRadius: "14px",
            border: "none",
            background: "#2563eb",
            color: "white",
            fontWeight: "700",
            cursor: "pointer",
            fontSize: "0.95rem",
            boxShadow: "0 10px 30px rgba(37,99,235,0.35)",
          }}
        >
          ← Back to Home
        </button>
      </div>

      {/* Stats */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto 35px auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: "24px",
            borderRadius: "22px",
            backdropFilter: "blur(12px)",
          }}
        >
          <p
            style={{
              color: "#94a3b8",
              marginBottom: "10px",
            }}
          >
            Total Reports
          </p>

          <h2
            style={{
              fontSize: "2.4rem",
              fontWeight: "800",
            }}
          >
            {reports.length}
          </h2>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: "24px",
            borderRadius: "22px",
            backdropFilter: "blur(12px)",
          }}
        >
          <p
            style={{
              color: "#94a3b8",
              marginBottom: "10px",
            }}
          >
            Highest Match Score
          </p>

          <h2
            style={{
              fontSize: "2.4rem",
              fontWeight: "800",
              color: "#4ade80",
            }}
          >
            {reports.length > 0
              ? Math.max(...reports.map((r) => r.matchScore))
              : 0}
            %
          </h2>
        </div>
      </div>

      {/* Reports Grid */}
      {reports.length > 0 ? (
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          {reports.map((report) => (
            <div
              key={report._id}
              onClick={() => navigate(`/interview/${report._id}`)}
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "24px",
                padding: "28px",
                cursor: "pointer",
                transition: "0.25s ease",
                backdropFilter: "blur(14px)",
                boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.border = "1px solid rgba(96,165,250,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0px)";
                e.currentTarget.style.border =
                  "1px solid rgba(255,255,255,0.08)";
              }}
            >
              {/* Top */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "22px",
                  gap: "14px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "1.35rem",
                      fontWeight: "700",
                      marginBottom: "10px",
                      lineHeight: "1.4",
                    }}
                  >
                    {report.title || "Untitled Position"}
                  </h3>

                  <p
                    style={{
                      color: "#94a3b8",
                      fontSize: "1.3em",
                    }}
                  >
                    {new Date(report.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      minWidth: "70px",
                      height: "70px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "800",
                      fontSize: "1rem",
                      background:
                        report.matchScore >= 80
                          ? "rgba(34,197,94,0.18)"
                          : report.matchScore >= 60
                            ? "rgba(251,191,36,0.18)"
                            : "rgba(239,68,68,0.18)",
                      color:
                        report.matchScore >= 80
                          ? "#4ade80"
                          : report.matchScore >= 60
                            ? "#facc15"
                            : "#f87171",
                      border:
                        report.matchScore >= 80
                          ? "1px solid rgba(74,222,128,0.3)"
                          : report.matchScore >= 60
                            ? "1px solid rgba(250,204,21,0.3)"
                            : "1px solid rgba(248,113,113,0.3)",
                    }}
                  >
                    {report.matchScore}%
                  </div>

                  <button
                    onClick={(e) => handleDeleteReport(e, report._id)}
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "12px",
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(239,68,68,0.12)",
                      color: "#f87171",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(239,68,68,0.22)";
                      e.currentTarget.style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(239,68,68,0.12)";
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6l-1 14H6L5 6"></path>
                      <path d="M10 11v6"></path>
                      <path d="M14 11v6"></path>
                      <path d="M9 6V4h6v2"></path>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Bottom */}
              <div
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  paddingTop: "18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color:
                      report.matchScore >= 80
                        ? "#4ade80"
                        : report.matchScore >= 60
                          ? "#facc15"
                          : "#f87171",
                    fontWeight: "700",
                    fontSize: "0.95rem",
                  }}
                >
                  {report.matchScore >= 80
                    ? "Excellent Match"
                    : report.matchScore >= 60
                      ? "Good Match"
                      : "Needs Improvement"}
                </span>

                {/* <span
                  style={{
                    color: "#60a5fa",
                    fontWeight: "700",
                    fontSize: "0.92rem",
                  }}
                >
                  View Report →
                </span> */}

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/interview/${report._id}`);
                    }}
                    style={{
                      padding: "8px 12px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#2563eb",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "600",
                    }}
                  >
                    View Report
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            maxWidth: "700px",
            margin: "100px auto",
            textAlign: "center",
            padding: "60px 30px",
            borderRadius: "28px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            style={{
              fontSize: "5rem",
              marginBottom: "20px",
            }}
          >
            📄
          </div>

          <h2
            style={{
              fontSize: "2rem",
              marginBottom: "16px",
            }}
          >
            No Interview Plans Yet
          </h2>

          <p
            style={{
              color: "#94a3b8",
              marginBottom: "28px",
              lineHeight: "1.8",
            }}
          >
            Start by generating your first AI-powered interview strategy.
          </p>

          <button
            onClick={() => navigate("/")}
            style={{
              padding: "14px 24px",
              borderRadius: "14px",
              border: "none",
              background: "#2563eb",
              color: "white",
              fontWeight: "700",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Create Interview Plan
          </button>
        </div>
      )}
    </div>
  );
};

export default Reports;
