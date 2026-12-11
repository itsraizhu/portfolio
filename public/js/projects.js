/**
 * ============================================================================
 * NABILA LATASYA — PORTFOLIO PROJECT REPOSITORY
 * ============================================================================
 * Clean, humble, and honest descriptions of projects & internship works.
 */

const PORTFOLIO_PROJECTS = [
  {
    "id": "it-helpdesk",
    "title": "Campus IT Helpdesk & Infrastructure Monitoring",
    "shortTitle": "Campus IT Helpdesk",
    "role": "Campus Internship · Web & Infrastructure Monitoring",
    "categoryTag": "Web Application · Network Monitoring · PTDI-STTD",
    "description": "Portal layanan IT terpadu dan dashboard monitoring infrastruktur jaringan kampus PTDI-STTD secara real-time.",
    "aboutText": "A centralized IT support and monitoring system designed for PTDI-STTD to supervise 21 campus buildings, tracking switch/AP health alongside integrated ticket escalation.",
    "hasDesktopMockup": true,
    "mockupType": "desktop",
    "liveUrl": "https://helpdesk-it.ptdisttd.ac.id/",
    "tabs": [
      {
        "id": "monitoring",
        "label": "Network & Service Monitoring",
        "tabTitle": "PTDI-STTD · Pusat Layanan & Infrastruktur IT",
        "urlPath": "https://helpdesk-it.ptdisttd.ac.id/monitoring",
        "badge": "Infrastruktur & Server Kampus",
        "description": "Antarmuka pemantauan status ketersediaan 21 gedung jaringan kampus, switch, AP, serta telemetri server layanan web secara real-time.",
        "image": "assets/helpdesk2.webp",
        "title": "Pusat Layanan & Infrastruktur IT PTDI-STTD",
        "tags": [
          "21 Gedung Kampus",
          "22 Distribution Switches",
          "197 Access Points",
          "1,394 Active Clients",
          "ICMP & HTTP Probe",
          "Live Probing"
        ]
      },
      {
        "id": "helpdesk",
        "label": "Helpdesk Portal",
        "tabTitle": "Helpdesk PTDI-STTD · Portal Layanan IT Terpadu",
        "urlPath": "https://helpdesk-it.ptdisttd.ac.id/",
        "badge": "Portal Layanan IT Terpadu",
        "description": "Portal pengajuan dan pelacakan tiket layanan IT bagi civitas akademika dan staf.",
        "image": "assets/helpdesk1.webp",
        "title": "Pusat Layanan IT Terpadu — Helpdesk Portal",
        "tags": [
          "Ajukan Tiket Baru",
          "Lacak Tiket",
          "Katalog Layanan IT",
          "Dokumentasi Kegiatan",
          "Helpdesk Assistant"
        ]
      }
    ],
    "features": [
      "Real-time Campus Infrastructure Telemetry",
      "Integrated Ticketing Workflow",
      "Secure Backend Architecture"
    ],
    "technologies": [
      "PHP",
      "JavaScript",
      "MySQL",
      "cURL / ICMP",
      "CSS3"
    ],
    "coverImage": "assets/helpdesk2.webp",
    "images": [
      {
        "url": "assets/helpdesk2.webp",
        "caption": "Dashboard Monitoring Infrastruktur Jaringan Kampus & Status Server Web"
      },
      {
        "url": "assets/helpdesk1.webp",
        "caption": "Landing Page Pusat Layanan IT Terpadu PTDI-STTD"
      }
    ],
    "github": null,
    "demo": "https://helpdesk-it.ptdisttd.ac.id/"
  },
  {
    "id": "xdr",
    "title": "Low-Overhead Extended Detection and Response (XDR)",
    "shortTitle": "Low-Overhead XDR",
    "role": "Project Manager & Backend/Detection Engineer",
    "categoryTag": "Cybersecurity & Incident Response · Group Final Project",
    "cardDescription": "A team-based project focused on exploring a lightweight XDR approach for a fintech environment, combining endpoint and network security monitoring with a web-based dashboard.",
    "description": "A team-based project focused on exploring a lightweight XDR approach for a fintech environment. The system combines endpoint and network security monitoring components with a web-based dashboard to support alert review and security event analysis.",
    "aboutText": "A team-based project focused on exploring a lightweight XDR approach for a fintech environment. The system combines endpoint and network security monitoring components with a web-based dashboard to support alert review and security event analysis.",
    "highlightsHeading": "Key Contributions",
    "highlights": [
      "Project Coordination: Coordinated project planning and task distribution within the team.",
      "Backend & Detection Pipeline: Worked on backend and detection-related components using the selected security monitoring tools.",
      "Multi-source Telemetry: Explored the use of Wazuh, Suricata, and Osquery to collect and analyze security-related events.",
      "Machine Learning Anomaly Detection: Worked with Python and Scikit-learn for an Isolation Forest-based anomaly detection approach.",
      "Monitoring Panel & Visualization: Contributed to a Laravel dashboard design for presenting monitoring information and alert history."
    ],
    "features": [
      "Project Coordination: Coordinated project planning and task distribution within the team.",
      "Backend & Detection Pipeline: Worked on backend and detection-related components using the selected security monitoring tools.",
      "Multi-source Telemetry: Explored the use of Wazuh, Suricata, and Osquery to collect and analyze security-related events.",
      "Machine Learning Anomaly Detection: Worked with Python and Scikit-learn for an Isolation Forest-based anomaly detection approach.",
      "Monitoring Panel & Visualization: Contributed to a Laravel dashboard design for presenting monitoring information and alert history."
    ],
    "scopeHeading": "Project Scope",
    "scope": "The project uses a simulated fintech use case to explore how multiple security monitoring components can work together. The emphasis is on detection workflows, anomaly detection concepts, and centralized visibility rather than claiming production-grade threat detection.",
    "technologies": [
      "Wazuh",
      "Suricata",
      "Osquery",
      "Python",
      "Scikit-learn",
      "Laravel"
    ],
    "coverImage": "assets/dash.webp",
    "hasXdrShowcase": true,
    "tabs": [
      {
        "id": "dashboard",
        "order": "01",
        "label": "Dashboard Overview",
        "shortLabel": "Dashboard",
        "category": "Dashboard Web",
        "subtitle": "Security Status & Metric Overview",
        "caption": "Menunjukkan ringkasan kondisi keamanan, status operasional sistem, dan ringkasan metrik alert terkini.",
        "image": "assets/dash.webp",
        "title": "Dashboard Overview — Security Status & Metric Overview",
        "tags": [
          "Dashboard Web",
          "Security Status",
          "Metric Overview",
          "Live Telemetry",
          "Laravel Panel"
        ]
      },
      {
        "id": "alerts",
        "order": "02",
        "label": "Alert History",
        "shortLabel": "Alert History",
        "category": "Dashboard Web",
        "subtitle": "Incident Log & Alert Records",
        "caption": "Menunjukkan riwayat alert yang terdeteksi oleh sistem secara terperinci beserta kronologi kejadiannya.",
        "image": "assets/dash2.webp",
        "title": "Alert History — Incident Log & Alert Records",
        "tags": [
          "Dashboard Web",
          "Incident Log",
          "Alert Records",
          "Chronological Timeline",
          "Event Telemetry"
        ]
      },
      {
        "id": "wazuh",
        "order": "03",
        "label": "Wazuh SIEM Dashboard",
        "shortLabel": "Wazuh SIEM",
        "category": "Ubuntu / SIEM",
        "subtitle": "Security Incident Telemetry",
        "caption": "Tampilan visualisasi alert pada Wazuh Dashboard yang menampilkan hasil deteksi dan klasifikasi tingkat keparahan ancaman.",
        "image": "assets/wazuh.webp",
        "title": "Wazuh SIEM Dashboard — Security Incident Telemetry",
        "tags": [
          "Ubuntu / SIEM",
          "Wazuh Dashboard",
          "Incident Telemetry",
          "Threat Classification",
          "MITRE ATT&CK"
        ]
      },
      {
        "id": "rules",
        "order": "04",
        "label": "Custom Detection Rules",
        "shortLabel": "Custom Rules",
        "category": "Ubuntu / Backend",
        "subtitle": "Local Rules Configuration (local_rules.xml)",
        "caption": "Konfigurasi custom rules pada file local_rules.xml (rule 100200, 100500, dan 100600) untuk mendeteksi pemindaian Nmap dan aktivitas anomali perilaku.",
        "image": "assets/rules.webp",
        "title": "Custom Detection Rules — local_rules.xml (Rule 100200, 100500, 100600)",
        "tags": [
          "Ubuntu / Backend",
          "local_rules.xml",
          "Rule 100200",
          "Rule 100500",
          "Rule 100600",
          "Nmap Scan Detection"
        ]
      }
    ],
    "images": [
      {
        "url": "assets/dash.webp",
        "caption": "Dashboard Overview — Security Status & Metric Overview"
      },
      {
        "url": "assets/dash2.webp",
        "caption": "Alert History — Incident Log & Alert Records"
      },
      {
        "url": "assets/wazuh.webp",
        "caption": "Wazuh SIEM Dashboard — Security Incident Telemetry"
      },
      {
        "url": "assets/rules.webp",
        "caption": "Custom Detection Rules Configuration (local_rules.xml)"
      }
    ],
    "i18n": {
      "en": {
        "title": "Low-Overhead Extended Detection and Response (XDR)",
        "shortTitle": "Low-Overhead XDR",
        "role": "Project Manager & Backend/Detection Engineer",
        "categoryTag": "Cybersecurity & Incident Response · Group Final Project",
        "cardDescription": "A team-based project focused on exploring a lightweight XDR approach for a fintech environment, combining endpoint and network security monitoring with a web-based dashboard.",
        "description": "A team-based project focused on exploring a lightweight XDR approach for a fintech environment. The system combines endpoint and network security monitoring components with a web-based dashboard to support alert review and security event analysis.",
        "aboutText": "A team-based project focused on exploring a lightweight XDR approach for a fintech environment. The system combines endpoint and network security monitoring components with a web-based dashboard to support alert review and security event analysis.",
        "highlightsHeading": "Key Contributions",
        "highlights": [
          "Project Coordination: Coordinated project planning and task distribution within the team.",
          "Backend & Detection Pipeline: Worked on backend and detection-related components using the selected security monitoring tools.",
          "Multi-source Telemetry: Explored the use of Wazuh, Suricata, and Osquery to collect and analyze security-related events.",
          "Machine Learning Anomaly Detection: Worked with Python and Scikit-learn for an Isolation Forest-based anomaly detection approach.",
          "Monitoring Panel & Visualization: Contributed to a Laravel dashboard design for presenting monitoring information and alert history."
        ],
        "scopeHeading": "Project Scope",
        "scope": "The project uses a simulated fintech use case to explore how multiple security monitoring components can work together. The emphasis is on detection workflows, anomaly detection concepts, and centralized visibility rather than claiming production-grade threat detection.",
        "technologies": [
          "Wazuh",
          "Suricata",
          "Osquery",
          "Python",
          "Scikit-learn",
          "Laravel"
        ],
        "tabs": [
          {
            "id": "dashboard",
            "order": "01",
            "label": "Dashboard Overview",
            "shortLabel": "Dashboard",
            "category": "Web Dashboard",
            "subtitle": "Security Status & Metric Overview",
            "caption": "Displays operational security status summary, system health metrics, and active threat alert overviews in real-time.",
            "image": "assets/dash.webp",
            "title": "Dashboard Overview — Security Status & Metric Overview",
            "tags": [
              "Web Dashboard",
              "Security Status",
              "Metric Overview",
              "Live Telemetry",
              "Laravel Panel"
            ]
          },
          {
            "id": "alerts",
            "order": "02",
            "label": "Alert History",
            "shortLabel": "Alert History",
            "category": "Web Dashboard",
            "subtitle": "Incident Log & Alert Records",
            "caption": "Detailed historical log of security alerts detected across monitored endpoints, including timestamps and threat severity classification.",
            "image": "assets/dash2.webp",
            "title": "Alert History — Incident Log & Alert Records",
            "tags": [
              "Web Dashboard",
              "Incident Log",
              "Alert Records",
              "Chronological Timeline",
              "Event Telemetry"
            ]
          },
          {
            "id": "wazuh",
            "order": "03",
            "label": "Wazuh SIEM Dashboard",
            "shortLabel": "Wazuh SIEM",
            "category": "Ubuntu / SIEM",
            "subtitle": "Security Incident Telemetry",
            "caption": "Alert visualization panel within Wazuh SIEM showing endpoint event detection, MITRE ATT&CK mappings, and severity ratings.",
            "image": "assets/wazuh.webp",
            "title": "Wazuh SIEM Dashboard — Security Incident Telemetry",
            "tags": [
              "Ubuntu / SIEM",
              "Wazuh Dashboard",
              "Incident Telemetry",
              "Threat Classification",
              "MITRE ATT&CK"
            ]
          },
          {
            "id": "rules",
            "order": "04",
            "label": "Custom Detection Rules",
            "shortLabel": "Custom Rules",
            "category": "Ubuntu / Backend",
            "subtitle": "Local Rules Configuration (local_rules.xml)",
            "caption": "Custom rule definitions in local_rules.xml (Rules 100200, 100500, and 100600) designed for Nmap scan detection and anomalous event tracking.",
            "image": "assets/rules.webp",
            "title": "Custom Detection Rules — local_rules.xml (Rule 100200, 100500, 100600)",
            "tags": [
              "Ubuntu / Backend",
              "local_rules.xml",
              "Rule 100200",
              "Rule 100500",
              "Rule 100600",
              "Nmap Scan Detection"
            ]
          }
        ]
      },
      "id": {
        "title": "Low-Overhead Extended Detection and Response (XDR)",
        "shortTitle": "Low-Overhead XDR",
        "role": "Project Manager & Backend/Detection Engineer",
        "categoryTag": "Cybersecurity & Incident Response · Group Final Project",
        "cardDescription": "Eksplorasi sistem XDR berbeban komputasi rendah (lightweight) untuk lingkungan fintech, mengintegrasikan monitoring endpoint dan jaringan dengan dashboard web.",
        "description": "Proyek tim yang berfokus pada eksplorasi pendekatan XDR berbeban komputasi rendah (lightweight) untuk lingkungan simulasi fintech. Sistem ini mengintegrasikan komponen pemantauan keamanan endpoint dan jaringan dengan dashboard berbasis web guna memfasilitasi peninjauan alert dan analisis insiden keamanan.",
        "aboutText": "Proyek tim yang berfokus pada eksplorasi pendekatan XDR berbeban komputasi rendah (lightweight) untuk lingkungan simulasi fintech. Sistem ini mengintegrasikan komponen pemantauan keamanan endpoint dan jaringan dengan dashboard berbasis web guna memfasilitasi peninjauan alert dan analisis insiden keamanan.",
        "highlightsHeading": "Kontribusi Utama",
        "highlights": [
          "Koordinasi Proyek: Mengoordinasikan perencanaan proyek dan distribusi tugas di dalam tim.",
          "Komponen Backend & Deteksi: Mengerjakan komponen backend dan alur deteksi menggunakan perangkat monitoring keamanan terpilih.",
          "Telemetri Multi-Sumber: Mengeksplorasi penggunaan Wazuh, Suricata, dan Osquery untuk mengumpulkan serta menganalisis telemetri insiden keamanan.",
          "Deteksi Anomali Machine Learning: Menerapkan skrip Python dan Scikit-learn dengan model Isolation Forest untuk pendekatan deteksi anomali.",
          "Panel Monitoring & Visualisasi: Berkontribusi pada perancangan dashboard Laravel untuk menyajikan informasi pemantauan dan riwayat alert."
        ],
        "scopeHeading": "Batasan & Cakupan Proyek",
        "scope": "Proyek ini menggunakan studi kasus simulasi lingkungan fintech untuk mengeksplorasi integrasi berbagai komponen pemantauan keamanan secara terpadu. Fokus utama adalah pada alur kerja deteksi, konsep deteksi anomali, serta sentralisasi visibilitas telemetri, tanpa mengklaim perlindungan ancaman setingkat production-grade.",
        "technologies": [
          "Wazuh",
          "Suricata",
          "Osquery",
          "Python",
          "Scikit-learn",
          "Laravel"
        ],
        "tabs": [
          {
            "id": "dashboard",
            "order": "01",
            "label": "Ringkasan Dashboard",
            "shortLabel": "Dashboard",
            "category": "Dashboard Web",
            "subtitle": "Security Status & Metric Overview",
            "caption": "Menunjukkan ringkasan kondisi keamanan, status operasional sistem, dan ringkasan metrik alert terkini.",
            "image": "assets/dash.webp",
            "title": "Dashboard Overview — Security Status & Metric Overview",
            "tags": [
              "Dashboard Web",
              "Security Status",
              "Metric Overview",
              "Live Telemetry",
              "Laravel Panel"
            ]
          },
          {
            "id": "alerts",
            "order": "02",
            "label": "Riwayat Alert",
            "shortLabel": "Riwayat Alert",
            "category": "Dashboard Web",
            "subtitle": "Incident Log & Alert Records",
            "caption": "Menunjukkan riwayat alert yang terdeteksi oleh sistem secara terperinci beserta kronologi kejadiannya.",
            "image": "assets/dash2.webp",
            "title": "Alert History — Incident Log & Alert Records",
            "tags": [
              "Dashboard Web",
              "Incident Log",
              "Alert Records",
              "Chronological Timeline",
              "Event Telemetry"
            ]
          },
          {
            "id": "wazuh",
            "order": "03",
            "label": "Dashboard Wazuh SIEM",
            "shortLabel": "Wazuh SIEM",
            "category": "Ubuntu / SIEM",
            "subtitle": "Security Incident Telemetry",
            "caption": "Tampilan visualisasi alert pada Wazuh Dashboard yang menampilkan hasil deteksi dan klasifikasi tingkat keparahan ancaman.",
            "image": "assets/wazuh.webp",
            "title": "Wazuh SIEM Dashboard — Security Incident Telemetry",
            "tags": [
              "Ubuntu / SIEM",
              "Wazuh Dashboard",
              "Incident Telemetry",
              "Threat Classification",
              "MITRE ATT&CK"
            ]
          },
          {
            "id": "rules",
            "order": "04",
            "label": "Aturan Deteksi Kustom",
            "shortLabel": "Aturan Kustom",
            "category": "Ubuntu / Backend",
            "subtitle": "Local Rules Configuration (local_rules.xml)",
            "caption": "Konfigurasi custom rules pada file local_rules.xml (rule 100200, 100500, dan 100600) untuk mendeteksi pemindaian Nmap dan aktivitas anomali perilaku.",
            "image": "assets/rules.webp",
            "title": "Custom Detection Rules — local_rules.xml (Rule 100200, 100500, 100600)",
            "tags": [
              "Ubuntu / Backend",
              "local_rules.xml",
              "Rule 100200",
              "Rule 100500",
              "Rule 100600",
              "Nmap Scan Detection"
            ]
          }
        ]
      }
    },
    "github": null,
    "demo": null
  },
  {
    "id": "attendance",
    "title": "Face Recognition Attendance System",
    "shortTitle": "Face Recognition Attendance",
    "role": "Internship Project · Development & Implementation of Selected Web & Face Recognition Components",
    "categoryTag": "Internship Project · PTDI-STTD",
    "cardDescription": "A digital attendance system combining Laravel and Python face recognition services to streamline biometric verification and attendance record management for PTDI-STTD cadets.",
    "description": "A digital attendance system combining Laravel and Python face recognition services to streamline biometric verification and attendance record management for PTDI-STTD cadets.",
    "aboutText": "A digital attendance system combining Laravel and Python face recognition services to streamline biometric verification and attendance record management for PTDI-STTD cadets.",
    "highlightsHeading": "Key Features & Capabilities",
    "highlights": [
      "Cadet Data Management: Centralized handling and organization of cadet profiles and enrollment records.",
      "Face Enrollment & Recognition: Camera-based biometric enrollment pipeline and facial feature extraction.",
      "Attendance Record Management: Real-time logging of daily attendance status, timestamps, and verification history.",
      "Web-Based Administration: Clean management interface for administrative oversight, verification, and audit tracking."
    ],
    "features": [
      "Cadet Data Management: Centralized handling and organization of cadet profiles and enrollment records.",
      "Face Enrollment & Recognition: Camera-based biometric enrollment pipeline and facial feature extraction.",
      "Attendance Record Management: Real-time logging of daily attendance status, timestamps, and verification history.",
      "Web-Based Administration: Clean management interface for administrative oversight, verification, and audit tracking."
    ],
    "technologies": [
      "Laravel",
      "PHP",
      "Python",
      "OpenCV",
      "InsightFace",
      "MySQL"
    ],
    "coverImage": "assets/adash.webp",
    "hasAttendanceShowcase": true,
    "tabs": [
      {
        "id": "dashboard",
        "order": "01",
        "label": "Main Dashboard",
        "shortLabel": "Main Dashboard",
        "category": "System Overview",
        "subtitle": "Main Administrative Dashboard & Real-Time Metrics",
        "caption": "Overview of system status, operational metrics, today's attendance summary, and quick access navigation.",
        "image": "assets/adash.webp",
        "title": "Main Administrative Dashboard & Real-Time Operational Overview",
        "tags": [
          "Laravel Dashboard",
          "InsightFace",
          "Live Metrics",
          "Operational Summary",
          "MySQL Sync"
        ]
      },
      {
        "id": "enrollment",
        "order": "02",
        "label": "Biometric Enrollment",
        "shortLabel": "Biometric Enrollment",
        "category": "Biometric Registration",
        "subtitle": "Camera-Assisted Cadet Biometric Registration",
        "caption": "Guided multi-angle face registration workflow with stability indicators to ensure accurate facial feature capture.",
        "image": "assets/daftar.webp",
        "title": "Biometric Enrollment Workflow & Facial Feature Extraction",
        "tags": [
          "InsightFace ArcFace",
          "OpenCV VideoCapture",
          "Mesh 68 Titik",
          "Embedding 512D",
          "Quality Check"
        ]
      },
      {
        "id": "terminal",
        "order": "03",
        "label": "Real-Time Terminal",
        "shortLabel": "Real-Time Terminal",
        "category": "Verification Terminal",
        "subtitle": "Real-Time Camera Biometric Attendance Terminal",
        "caption": "Interactive live terminal matching facial biometrics and verifying attendance status in real time.",
        "image": "assets/absen.webp",
        "title": "Real-Time Biometric Attendance Terminal & Facial Verification",
        "tags": [
          "Real-Time Camera",
          "ArcFace Recognition",
          "Live Cosine Match",
          "Sub-Second Verification",
          "Audit Timestamp"
        ]
      },
      {
        "id": "logs",
        "order": "04",
        "label": "Attendance Logs",
        "shortLabel": "Attendance Logs",
        "category": "Attendance Logs",
        "subtitle": "Comprehensive Attendance Records & Verification Logs",
        "caption": "Comprehensive audit trail recording photo evidence, student profiles, timestamps, and detection logs.",
        "image": "assets/logs.webp",
        "title": "Attendance Record Table & Verification History Logs",
        "tags": [
          "Attendance Logs",
          "Timestamp Verification",
          "Similarity Score",
          "Apel Pagi",
          "Export PDF/Excel"
        ]
      }
    ],
    "images": [
      {
        "url": "assets/adash.webp",
        "caption": "Face Recognition Attendance System Dashboard"
      },
      {
        "url": "assets/daftar.webp",
        "caption": "Biometric Enrollment Workflow"
      },
      {
        "url": "assets/absen.webp",
        "caption": "Real-Time Verification Terminal"
      },
      {
        "url": "assets/logs.webp",
        "caption": "Attendance Records & Logs"
      }
    ],
    "i18n": {
      "en": {
        "title": "Face Recognition Attendance System",
        "shortTitle": "Face Recognition Attendance",
        "role": "Internship Project · Web & Face Recognition Implementation",
        "categoryTag": "Internship Project · PTDI-STTD",
        "cardDescription": "A digital attendance system combining Laravel and Python face recognition services to streamline biometric verification and attendance record management for PTDI-STTD cadets.",
        "description": "A digital attendance system combining Laravel and Python face recognition services to streamline biometric verification and attendance record management for PTDI-STTD cadets.",
        "aboutText": "A digital attendance system combining Laravel and Python face recognition services to streamline biometric verification and attendance record management for PTDI-STTD cadets.",
        "highlightsHeading": "Key Features & Capabilities",
        "highlights": [
          "Cadet Data Management: Centralized handling and organization of cadet profiles and enrollment records.",
          "Face Enrollment & Recognition: Camera-based biometric enrollment pipeline and facial feature extraction.",
          "Attendance Record Management: Real-time logging of daily attendance status, timestamps, and verification history.",
          "Web-Based Administration: Clean management interface for administrative oversight, verification, and audit tracking."
        ],
        "technologies": [
          "Laravel",
          "PHP",
          "Python",
          "OpenCV",
          "InsightFace",
          "MySQL"
        ],
        "tabs": [
          {
            "id": "dashboard",
            "order": "01",
            "label": "Main Dashboard",
            "shortLabel": "Main Dashboard",
            "category": "System Overview",
            "subtitle": "System Overview",
            "caption": "Overview of system status, operational metrics, today's attendance summary, and quick access navigation.",
            "image": "assets/adash.webp",
            "title": "Main Administrative Dashboard & Real-Time Operational Overview",
            "tags": [
              "Laravel Dashboard",
              "InsightFace",
              "Live Metrics",
              "Operational Summary",
              "MySQL Sync"
            ]
          },
          {
            "id": "enrollment",
            "order": "02",
            "label": "Biometric Enrollment",
            "shortLabel": "Biometric Enrollment",
            "category": "Biometric Registration",
            "subtitle": "Biometric Registration",
            "caption": "Guided multi-angle face registration workflow with stability indicators to ensure accurate facial feature capture.",
            "image": "assets/daftar.webp",
            "title": "Biometric Enrollment Workflow & Facial Feature Extraction",
            "tags": [
              "InsightFace ArcFace",
              "OpenCV VideoCapture",
              "Mesh 68 Titik",
              "Embedding 512D",
              "Quality Check"
            ]
          },
          {
            "id": "terminal",
            "order": "03",
            "label": "Real-Time Terminal",
            "shortLabel": "Real-Time Terminal",
            "category": "Verification Terminal",
            "subtitle": "Real-Time Verification",
            "caption": "Interactive live terminal matching facial biometrics and verifying attendance status in real time.",
            "image": "assets/absen.webp",
            "title": "Real-Time Biometric Attendance Terminal & Facial Verification",
            "tags": [
              "Real-Time Camera",
              "ArcFace Recognition",
              "Live Cosine Match",
              "Sub-Second Verification",
              "Audit Timestamp"
            ]
          },
          {
            "id": "logs",
            "order": "04",
            "label": "Attendance Logs",
            "shortLabel": "Attendance Logs",
            "category": "Attendance Logs",
            "subtitle": "Attendance History & Logs",
            "caption": "Comprehensive audit trail recording photo evidence, student profiles, timestamps, and detection logs.",
            "image": "assets/logs.webp",
            "title": "Attendance Record Table & Verification History Logs",
            "tags": [
              "Attendance Logs",
              "Timestamp Verification",
              "Similarity Score",
              "Apel Pagi",
              "Export PDF/Excel"
            ]
          }
        ]
      },
      "id": {
        "title": "Web Absensi Wajah (Face Recognition Attendance System)",
        "shortTitle": "Absensi Wajah",
        "role": "Proyek Magang · Pengembangan Komponen Web & Pengenalan Wajah",
        "categoryTag": "Proyek Magang · PTDI-STTD",
        "cardDescription": "Sistem absensi digital terintegrasi berbasis Laravel dan layanan computer vision Python untuk verifikasi biometrik wajah serta pencatatan presensi taruna PTDI-STTD.",
        "description": "Sistem absensi digital terintegrasi berbasis Laravel dan layanan computer vision Python untuk verifikasi biometrik wajah serta pencatatan presensi taruna PTDI-STTD.",
        "aboutText": "Sistem absensi digital terintegrasi berbasis Laravel dan layanan computer vision Python untuk verifikasi biometrik wajah serta pencatatan presensi taruna PTDI-STTD.",
        "highlightsHeading": "Poin Fitur & Teknis Utama",
        "highlights": [
          "Manajemen Data Taruna: Pengelolaan terpusat profil taruna, data NIT, dan status kelas secara terstruktur.",
          "Enrollment & Verifikasi Wajah: Alur pendaftaran biometrik berbasis kamera serta ekstraksi fitur wajah dengan akurasi tinggi.",
          "Pencatatan Presensi Real-Time: Pencatatan otomatis status kehadiran harian, timestamp verifikasi, dan riwayat presensi.",
          "Administrasi Berbasis Web: Panel manajemen intuitif untuk pengawasan admin, verifikasi data, dan audit kehadiran."
        ],
        "technologies": [
          "Laravel",
          "PHP",
          "Python",
          "OpenCV",
          "InsightFace",
          "MySQL"
        ],
        "tabs": [
          {
            "id": "dashboard",
            "order": "01",
            "label": "Dashboard Utama",
            "shortLabel": "Dashboard Utama",
            "category": "Ringkasan Sistem",
            "subtitle": "Ringkasan Operasional Sistem",
            "caption": "Ringkasan metrik operasional, status server, rekapitulasi kehadiran harian, dan navigasi aksi cepat.",
            "image": "assets/adash.webp",
            "title": "Dashboard Administrasi Utama & Ringkasan Operasional Real-Time",
            "tags": [
              "Dashboard Laravel",
              "InsightFace",
              "Statistik Presensi",
              "Ringkasan Operasional",
              "Sinkronisasi MySQL"
            ]
          },
          {
            "id": "enrollment",
            "order": "02",
            "label": "Pendaftaran Biometrik",
            "shortLabel": "Pendaftaran Biometrik",
            "category": "Registrasi Biometrik",
            "subtitle": "Pendaftaran Biometrik Wajah",
            "caption": "Alur pendaftaran biometrik terpandu multi-sudut dengan indikator kestabilan posisi wajah.",
            "image": "assets/daftar.webp",
            "title": "Pendaftaran Biometrik Wajah & Ekstraksi Fitur Biometrik",
            "tags": [
              "InsightFace ArcFace",
              "VideoCapture OpenCV",
              "Mesh 68 Titik",
              "Embedding 512D",
              "Validasi Kualitas"
            ]
          },
          {
            "id": "terminal",
            "order": "03",
            "label": "Terminal Presensi",
            "shortLabel": "Terminal Presensi",
            "category": "Terminal Presensi",
            "subtitle": "Verifikasi Presensi Real-Time",
            "caption": "Layar presensi langsung yang mencocokkan biometrik wajah dan memverifikasi status ketepatan waktu secara otomatis.",
            "image": "assets/absen.webp",
            "title": "Terminal Presensi Real-Time & Verifikasi Biometrik Wajah",
            "tags": [
              "Kamera Real-Time",
              "Pengenalan ArcFace",
              "Pencocokan Kosinus",
              "Verifikasi Cepat",
              "Timestamp Otomatis"
            ]
          },
          {
            "id": "logs",
            "order": "04",
            "label": "Rekapitulasi Absensi",
            "shortLabel": "Rekapitulasi Absensi",
            "category": "Log Presensi",
            "subtitle": "Riwayat & Rekapitulasi Presensi",
            "caption": "Tabel pencatatan riwayat presensi yang memuat bukti visual, identitas taruna, waktu pemindaian, dan status kehadiran.",
            "image": "assets/logs.webp",
            "title": "Tabel Log Presensi Lengkap & Riwayat Verifikasi Kehadiran",
            "tags": [
              "Log Presensi",
              "Verifikasi Timestamp",
              "Skor Kemiripan",
              "Apel Pagi",
              "Ekspor PDF/Excel"
            ]
          }
        ]
      }
    },
    "github": null,
    "demo": null
  },
  {
    "id": "pet",
    "aliases": [
      "pet_adopt",
      "adopt",
      "adoptme"
    ],
    "title": "AdoptMe — Pet Adoption & Shelter App",
    "shortTitle": "AdoptMe",
    "role": "Full-Stack Mobile & Web Developer",
    "categoryTag": "Cross-Platform Mobile & Web · Flutter & Dart",
    "cardDescription": "Developed a cross-platform pet adoption application for Android and Web to simplify pet discovery and organize the adoption process between shelters and adopters. The application combines an interactive pet catalog, online booking with email confirmations, adoption tracking, and an admin dashboard for shelter management.",
    "description": "Developed a cross-platform pet adoption application for Android and Web to simplify pet discovery and organize the adoption process between shelters and adopters. The application combines an interactive pet catalog, online booking with email confirmations, adoption tracking, and an admin dashboard for shelter management.",
    "aboutText": "Developed a cross-platform pet adoption application for Android and Web to simplify pet discovery and organize the adoption process between shelters and adopters. The application combines an interactive pet catalog, online booking with email confirmations, adoption tracking, and an admin dashboard for shelter management.",
    "featuresHeading": "Key Features",
    "features": [
      "Role-Based Access: Separate interfaces for adopters and administrators, with access to profile management, favorites, and adoption records.",
      "Pet & Shelter Management: CRUD operations for pet inventory and categories, including availability filters and booking cancellation.",
      "Online Booking & Confirmation: Generate structured adoption messages and update pet and order statuses during the booking process.",
      "Handover Documentation & Storage: Support handover photo uploads and adoption completion records, using SQLite for mobile storage and in-memory storage for Web."
    ],
    "technologies": [
      "Flutter",
      "Dart",
      "SQLite",
      "file_picker",
      "url_launcher"
    ],
    "coverImage": "assets/project-pet.svg",
    "hasMobileMockup": true,
    "tabs": [
      {
        "id": "admin",
        "label": "Admin Panel",
        "badge": "Backoffice & Management",
        "description": "Administrative controls for managing pet listings, shelter inventories, and processing adoption applications.",
        "screens": [
          {
            "id": "admindash",
            "title": "Admin Dashboard",
            "subtitle": "System overview, active statistics, and pending application alerts.",
            "image": "assets/admindash.webp",
            "fit": "cover",
            "tags": [
              "Dashboard",
              "Metrics",
              "Shelter Stats"
            ]
          },
          {
            "id": "adminpet",
            "title": "Manage Pet",
            "subtitle": "Pet catalog manager for adding, updating status, and medical records.",
            "image": "assets/adminpet.webp",
            "fit": "cover",
            "tags": [
              "CRUD",
              "Catalog",
              "Health Status"
            ]
          },
          {
            "id": "adminorder",
            "title": "Adopt Order",
            "subtitle": "Adoption order fulfillment, verification, and appointment approvals.",
            "image": "assets/adminorder.webp",
            "fit": "cover",
            "tags": [
              "Order Queue",
              "Verification",
              "Approval"
            ]
          }
        ]
      },
      {
        "id": "customer",
        "label": "Customer View",
        "badge": "End-User Adoption Flow",
        "description": "Customer-facing mobile experience for discovering pets, reading bio details, and submitting adoption requests.",
        "screens": [
          {
            "id": "petdetail",
            "title": "Pet Detail",
            "subtitle": "High-engagement profile displaying animal age, breed, traits & adopt CTA.",
            "image": "assets/pet detail.png",
            "fit": "cover",
            "tags": [
              "Profile",
              "Bio Details",
              "Direct Adopt"
            ]
          },
          {
            "id": "custorder",
            "title": "Customer Order",
            "subtitle": "Seamless application form to submit adopter preferences and schedule visit.",
            "image": "assets/custorder.webp",
            "fit": "cover",
            "tags": [
              "Application",
              "Checkout",
              "Schedule"
            ]
          },
          {
            "id": "booked",
            "title": "Booking Success",
            "subtitle": "Appointment confirmation screen with scheduled pickup details.",
            "image": "assets/booked.webp",
            "fit": "cover",
            "tags": [
              "Confirmation",
              "Appointment",
              "Status"
            ]
          }
        ]
      }
    ],
    "i18n": {
      "en": {
        "title": "AdoptMe — Pet Adoption & Shelter App",
        "shortTitle": "AdoptMe",
        "role": "Full-Stack Mobile & Web Developer",
        "categoryTag": "Cross-Platform Mobile & Web · Flutter & Dart",
        "cardDescription": "Developed a cross-platform pet adoption application for Android and Web to simplify pet discovery and organize the adoption process between shelters and adopters. The application combines an interactive pet catalog, online booking with email confirmations, adoption tracking, and an admin dashboard for shelter management.",
        "description": "Developed a cross-platform pet adoption application for Android and Web to simplify pet discovery and organize the adoption process between shelters and adopters. The application combines an interactive pet catalog, online booking with email confirmations, adoption tracking, and an admin dashboard for shelter management.",
        "aboutText": "Developed a cross-platform pet adoption application for Android and Web to simplify pet discovery and organize the adoption process between shelters and adopters. The application combines an interactive pet catalog, online booking with email confirmations, adoption tracking, and an admin dashboard for shelter management.",
        "featuresHeading": "Key Features",
        "features": [
          "Role-Based Access: Separate interfaces for adopters and administrators, with access to profile management, favorites, and adoption records.",
          "Pet & Shelter Management: CRUD operations for pet inventory and categories, including availability filters and booking cancellation.",
          "Online Booking & Confirmation: Generate structured adoption messages and update pet and order statuses during the booking process.",
          "Handover Documentation & Storage: Support handover photo uploads and adoption completion records, using SQLite for mobile storage and in-memory storage for Web."
        ],
        "technologies": [
          "Flutter",
          "Dart",
          "SQLite",
          "file_picker",
          "url_launcher"
        ],
        "tabs": [
          {
            "id": "admin",
            "label": "Admin Panel",
            "badge": "Backoffice & Management",
            "description": "Administrative controls for managing pet listings, shelter inventories, and processing adoption applications.",
            "screens": [
              {
                "id": "admindash",
                "title": "Admin Dashboard",
                "subtitle": "System overview, active statistics, and pending application alerts.",
                "image": "assets/admindash.webp",
                "fit": "cover",
                "tags": [
                  "Dashboard",
                  "Metrics",
                  "Shelter Stats"
                ]
              },
              {
                "id": "adminpet",
                "title": "Manage Pet",
                "subtitle": "Pet catalog manager for adding, updating status, and medical records.",
                "image": "assets/adminpet.webp",
                "fit": "cover",
                "tags": [
                  "CRUD",
                  "Catalog",
                  "Health Status"
                ]
              },
              {
                "id": "adminorder",
                "title": "Adopt Order",
                "subtitle": "Adoption order fulfillment, verification, and appointment approvals.",
                "image": "assets/adminorder.webp",
                "fit": "cover",
                "tags": [
                  "Order Queue",
                  "Verification",
                  "Approval"
                ]
              }
            ]
          },
          {
            "id": "customer",
            "label": "Customer View",
            "badge": "End-User Adoption Flow",
            "description": "Customer-facing mobile experience for discovering pets, reading bio details, and submitting adoption requests.",
            "screens": [
              {
                "id": "petdetail",
                "title": "Pet Detail",
                "subtitle": "High-engagement profile displaying animal age, breed, traits & adopt CTA.",
                "image": "assets/pet detail.png",
                "fit": "cover",
                "tags": [
                  "Profile",
                  "Bio Details",
                  "Direct Adopt"
                ]
              },
              {
                "id": "custorder",
                "title": "Customer Order",
                "subtitle": "Seamless application form to submit adopter preferences and schedule visit.",
                "image": "assets/custorder.webp",
                "fit": "cover",
                "tags": [
                  "Application",
                  "Checkout",
                  "Schedule"
                ]
              },
              {
                "id": "booked",
                "title": "Booking Success",
                "subtitle": "Appointment confirmation screen with scheduled pickup details.",
                "image": "assets/booked.webp",
                "fit": "cover",
                "tags": [
                  "Confirmation",
                  "Appointment",
                  "Status"
                ]
              }
            ]
          }
        ]
      },
      "id": {
        "title": "AdoptMe — Aplikasi Adopsi Hewan & Shelter",
        "shortTitle": "AdoptMe",
        "role": "Full-Stack Mobile & Web Developer",
        "categoryTag": "Aplikasi Mobile & Web Multiplatform · Flutter & Dart",
        "cardDescription": "Mengembangkan aplikasi adopsi hewan multiplatform untuk Android dan Web guna memudahkan pencarian hewan dan mengatur proses adopsi antara shelter dan calon adopter. Aplikasi ini menggabungkan katalog hewan interaktif, pemesanan melalui WhatsApp, pelacakan adopsi, dan dashboard admin untuk pengelolaan shelter.",
        "description": "Mengembangkan aplikasi adopsi hewan multiplatform untuk Android dan Web guna memudahkan pencarian hewan dan mengatur proses adopsi antara shelter dan calon adopter. Aplikasi ini menggabungkan katalog hewan interaktif, pemesanan melalui WhatsApp, pelacakan adopsi, dan dashboard admin untuk pengelolaan shelter.",
        "aboutText": "Mengembangkan aplikasi adopsi hewan multiplatform untuk Android dan Web guna memudahkan pencarian hewan dan mengatur proses adopsi antara shelter dan calon adopter. Aplikasi ini menggabungkan katalog hewan interaktif, pemesanan melalui WhatsApp, pelacakan adopsi, dan dashboard admin untuk pengelolaan shelter.",
        "featuresHeading": "Fitur Utama",
        "features": [
          "Akses Berbasis Peran: Memisahkan antarmuka adopter dan admin, termasuk pengelolaan profil, favorit, dan riwayat adopsi.",
          "Pengelolaan Hewan dan Shelter: Fitur CRUD untuk inventaris dan kategori hewan, termasuk filter ketersediaan dan pembatalan booking.",
          "Pemesanan online & konfirmasi email: Membuat pesan adopsi terstruktur dan memperbarui status hewan serta pesanan selama proses booking.",
          "Dokumentasi Serah Terima dan Penyimpanan: Mendukung unggahan foto serah terima dan pencatatan tanggal adopsi selesai, menggunakan SQLite pada mobile dan penyimpanan sementara di Web."
        ],
        "technologies": [
          "Flutter",
          "Dart",
          "SQLite",
          "file_picker",
          "url_launcher"
        ],
        "tabs": [
          {
            "id": "admin",
            "label": "Panel Admin",
            "badge": "Pengelolaan & Backoffice",
            "description": "Kontrol administratif untuk mengelola daftar hewan, inventaris shelter, dan memproses pengajuan adopsi.",
            "screens": [
              {
                "id": "admindash",
                "title": "Dashboard Admin",
                "subtitle": "Ringkasan sistem, statistik aktif, dan pemantauan permohonan tertunda.",
                "image": "assets/admindash.webp",
                "fit": "cover",
                "tags": [
                  "Dashboard",
                  "Metrik",
                  "Statistik Shelter"
                ]
              },
              {
                "id": "adminpet",
                "title": "Kelola Hewan",
                "subtitle": "Manajer katalog hewan untuk menambah, memperbarui status, dan riwayat medis.",
                "image": "assets/adminpet.webp",
                "fit": "cover",
                "tags": [
                  "CRUD",
                  "Katalog",
                  "Status Medis"
                ]
              },
              {
                "id": "adminorder",
                "title": "Pesanan Adopsi",
                "subtitle": "Pemenuhan pesanan adopsi, verifikasi data, dan persetujuan jadwal temu.",
                "image": "assets/adminorder.webp",
                "fit": "cover",
                "tags": [
                  "Antrean Pesanan",
                  "Verifikasi",
                  "Persetujuan"
                ]
              }
            ]
          },
          {
            "id": "customer",
            "label": "Tampilan Pengguna",
            "badge": "Alur Adopsi Adopter",
            "description": "Pengalaman mobile calon adopter untuk menemukan hewan peliharaan, membaca detail bio, dan mengajukan adopsi.",
            "screens": [
              {
                "id": "petdetail",
                "title": "Detail Hewan",
                "subtitle": "Profil lengkap dengan visual interaktif menampilkan usia, ras, karakter, dan tombol CTA adopsi.",
                "image": "assets/pet detail.png",
                "fit": "cover",
                "tags": [
                  "Profil",
                  "Detail Bio",
                  "Adopsi Langsung"
                ]
              },
              {
                "id": "custorder",
                "title": "Pemesanan Adopter",
                "subtitle": "Formulir pengajuan adopsi terstruktur untuk preferensi adopter dan jadwal kunjungan.",
                "image": "assets/custorder.webp",
                "fit": "cover",
                "tags": [
                  "Aplikasi",
                  "Checkout",
                  "Jadwal"
                ]
              },
              {
                "id": "booked",
                "title": "Booking Berhasil",
                "subtitle": "Layar konfirmasi janji temu dengan jadwal penjemputan dan instruksi konfirmasi via email.",
                "image": "assets/booked.webp",
                "fit": "cover",
                "tags": [
                  "Konfirmasi",
                  "Janji Temu",
                  "Status"
                ]
              }
            ]
          }
        ]
      }
    },
    "images": [
      {
        "url": "assets/project-pet.svg",
        "caption": "AdoptMe — Pet Adoption & Shelter App UI"
      }
    ],
    "github": null,
    "demo": null
  },
  {
    "id": "k3",
    "aliases": [
      "k3-secure"
    ],
    "title": "K3-Secure — PPE Detection & Monitoring",
    "shortTitle": "K3-Secure",
    "role": "Computer Vision & Full-Stack Web Development",
    "categoryTag": "Computer Vision · Workplace Safety (K3) · Flask & YOLO",
    "cardDescription": "A Flask-powered web application utilizing computer vision to monitor workplace Personal Protective Equipment (PPE) compliance across camera feeds and video archives.",
    "description": "A Flask-powered web application utilizing computer vision to monitor workplace Personal Protective Equipment (PPE) compliance across camera feeds and video archives.",
    "aboutText": "A Flask-powered web application utilizing computer vision to monitor workplace Personal Protective Equipment (PPE) compliance across camera feeds and video archives.",
    "highlightsHeading": "Key Technical Implementation",
    "highlights": [
      "Multi-Object Tracking: Leverages object detection and ByteTrack tracking to assign persistent IDs to workers, preventing frame-by-frame duplicate recognition.",
      "Anti-Flicker & Temporal Buffer: Evaluates status consistency across multiple frames to verify safety helmets, reflective vests, and boots, reducing false alerts caused by camera angles or momentary occlusions.",
      "Single-Incident & Cooldown Logging: Implements violation duration checks and incident cooldowns per tracked worker to eliminate spam logging in the database.",
      "Monitoring & Audit Interface: Features a live monitoring dashboard, risk-categorized violation tables, record filtering, and a modal for snapshot-based manual verification."
    ],
    "features": [
      "Multi-Object Tracking: Leverages object detection and ByteTrack tracking to assign persistent IDs to workers, preventing frame-by-frame duplicate recognition.",
      "Anti-Flicker & Temporal Buffer: Evaluates status consistency across multiple frames to verify safety helmets, reflective vests, and boots, reducing false alerts caused by camera angles or momentary occlusions.",
      "Single-Incident & Cooldown Logging: Implements violation duration checks and incident cooldowns per tracked worker to eliminate spam logging in the database.",
      "Monitoring & Audit Interface: Features a live monitoring dashboard, risk-categorized violation tables, record filtering, and a modal for snapshot-based manual verification."
    ],
    "technologies": [
      "Python",
      "Flask",
      "YOLO",
      "OpenCV",
      "SQLite",
      "HTML5",
      "CSS3",
      "JavaScript"
    ],
    "coverImage": "assets/k3-1.webp",
    "hasK3Showcase": true,
    "tabs": [
      {
        "id": "stream",
        "order": "01",
        "label": "Dashboard Monitoring Stream",
        "shortLabel": "Live Stream",
        "category": "Live Monitoring",
        "subtitle": "Real-Time Stream & Inference",
        "caption": "Live video and camera stream monitoring interface featuring PPE detection bounding boxes, compliance verification status, and real-time operational metrics.",
        "image": "assets/k3-1.webp",
        "title": "Dashboard Monitoring Stream — Real-Time Detection & Compliance Metrics",
        "tags": [
          "Flask Stream",
          "YOLO Detection",
          "ByteTrack Tracking",
          "Live Bounding Box",
          "Real-Time Metrics"
        ]
      },
      {
        "id": "table",
        "order": "02",
        "label": "Violation Records Table",
        "shortLabel": "Violation Log",
        "category": "Audit Log",
        "subtitle": "Historical Records & Risk Severity",
        "caption": "Risk-categorized PPE violation audit log table with severity levels (High/Medium/Low), compliance metrics overview, and record filtering.",
        "image": "assets/k3-2.webp",
        "title": "Violation Records Table — Risk Analysis & Incident History",
        "tags": [
          "SQLite Database",
          "Risk Categorization",
          "Anti-Spam Cooldown",
          "Incident History",
          "Audit Table"
        ]
      },
      {
        "id": "modal",
        "order": "03",
        "label": "Audit & Verification Modal",
        "shortLabel": "Audit Modal",
        "category": "Manual Verification",
        "subtitle": "Worker Snapshot & Itemized Check",
        "caption": "Detailed inspection modal for manual audit verification, displaying worker snapshot crops, breakdown of helmet, vest, and boots status, and audit correction actions.",
        "image": "assets/k3-3.webp",
        "title": "Audit Detail Modal — Snapshot Verification & Itemized PPE Review",
        "tags": [
          "Snapshot Crop",
          "Verification Modal",
          "Manual Audit",
          "Itemized PPE Status",
          "Inspection View"
        ]
      }
    ],
    "images": [
      {
        "url": "assets/k3-1.webp",
        "caption": "Dashboard Monitoring Stream (k3-1)"
      },
      {
        "url": "assets/k3-2.webp",
        "caption": "Tabel Log Riwayat Pelanggaran (k3-2)"
      },
      {
        "url": "assets/k3-3.webp",
        "caption": "Modal Detail Audit Pelanggaran (k3-3)"
      }
    ],
    "i18n": {
      "en": {
        "title": "K3-Secure — PPE Detection & Monitoring",
        "shortTitle": "K3-Secure",
        "role": "Computer Vision & Full-Stack Web Development",
        "categoryTag": "Computer Vision · Workplace Safety (K3) · Flask & YOLO",
        "cardDescription": "A Flask-powered web application utilizing computer vision to monitor workplace Personal Protective Equipment (PPE) compliance across camera feeds and video archives.",
        "description": "A Flask-powered web application utilizing computer vision to monitor workplace Personal Protective Equipment (PPE) compliance across camera feeds and video archives.",
        "aboutText": "A Flask-powered web application utilizing computer vision to monitor workplace Personal Protective Equipment (PPE) compliance across camera feeds and video archives.",
        "highlightsHeading": "Key Technical Implementation",
        "highlights": [
          "Multi-Object Tracking: Leverages object detection and ByteTrack tracking to assign persistent IDs to workers, preventing frame-by-frame duplicate recognition.",
          "Anti-Flicker & Temporal Buffer: Evaluates status consistency across multiple frames to verify safety helmets, reflective vests, and boots, reducing false alerts caused by camera angles or momentary occlusions.",
          "Single-Incident & Cooldown Logging: Implements violation duration checks and incident cooldowns per tracked worker to eliminate spam logging in the database.",
          "Monitoring & Audit Interface: Features a live monitoring dashboard, risk-categorized violation tables, record filtering, and a modal for snapshot-based manual verification."
        ],
        "technologies": [
          "Python",
          "Flask",
          "YOLO",
          "OpenCV",
          "SQLite",
          "HTML5",
          "CSS3",
          "JavaScript"
        ],
        "tabs": [
          {
            "id": "stream",
            "order": "01",
            "label": "Dashboard Monitoring Stream",
            "shortLabel": "Live Stream",
            "category": "Live Monitoring",
            "subtitle": "Real-Time Stream & Inference",
            "caption": "Live video and camera stream monitoring interface featuring PPE detection bounding boxes, compliance verification status, and real-time operational metrics.",
            "image": "assets/k3-1.webp",
            "title": "Dashboard Monitoring Stream — Real-Time Detection & Compliance Metrics",
            "tags": [
              "Flask Stream",
              "YOLO Detection",
              "ByteTrack Tracking",
              "Live Bounding Box",
              "Real-Time Metrics"
            ]
          },
          {
            "id": "table",
            "order": "02",
            "label": "Violation Records Table",
            "shortLabel": "Violation Log",
            "category": "Audit Log",
            "subtitle": "Historical Records & Risk Severity",
            "caption": "Risk-categorized PPE violation audit log table with severity levels (High/Medium/Low), compliance metrics overview, and record filtering.",
            "image": "assets/k3-2.webp",
            "title": "Violation Records Table — Risk Analysis & Incident History",
            "tags": [
              "SQLite Database",
              "Risk Categorization",
              "Anti-Spam Cooldown",
              "Incident History",
              "Audit Table"
            ]
          },
          {
            "id": "modal",
            "order": "03",
            "label": "Audit & Verification Modal",
            "shortLabel": "Audit Modal",
            "category": "Manual Verification",
            "subtitle": "Worker Snapshot & Itemized Check",
            "caption": "Detailed inspection modal for manual audit verification, displaying worker snapshot crops, breakdown of helmet, vest, and boots status, and audit correction actions.",
            "image": "assets/k3-3.webp",
            "title": "Audit Detail Modal — Snapshot Verification & Itemized PPE Review",
            "tags": [
              "Snapshot Crop",
              "Verification Modal",
              "Manual Audit",
              "Itemized PPE Status",
              "Inspection View"
            ]
          }
        ]
      },
      "id": {
        "title": "K3-Secure — Sistem Pemantauan APD",
        "shortTitle": "K3-Secure",
        "role": "Pengembangan Computer Vision & Web Full-Stack",
        "categoryTag": "Computer Vision · Keselamatan Kerja (K3) · Flask & YOLO",
        "cardDescription": "Aplikasi web berbasis Flask dan model deteksi objek untuk memantau kepatuhan penggunaan Alat Pelindung Diri (APD) pekerja konstruksi/pabrik melalui stream kamera atau arsip video.",
        "description": "Aplikasi web berbasis Flask dan model deteksi objek untuk memantau kepatuhan penggunaan Alat Pelindung Diri (APD) pekerja konstruksi/pabrik melalui stream kamera atau arsip video.",
        "aboutText": "Aplikasi web berbasis Flask dan model deteksi objek untuk memantau kepatuhan penggunaan Alat Pelindung Diri (APD) pekerja konstruksi/pabrik melalui stream kamera atau arsip video.",
        "highlightsHeading": "Poin Fitur & Teknis Utama",
        "highlights": [
          "Deteksi & Tracking Pekerja: Menggunakan deteksi orang dan object tracking (ByteTrack) untuk memberikan ID unik pada setiap pekerja di area kamera sehingga tidak terdeteksi ganda di setiap frame.",
          "Evaluasi Status APD & Anti-Flicker: Menggunakan temporal buffer (evaluasi konsistensi status beberapa frame) untuk memverifikasi kelengkapan helm, rompi safety, dan sepatu boots guna meminimalkan kesalahan deteksi akibat perubahan sudut kamera atau oklusi sesaat.",
          "Pencegahan Spam Log Pelanggaran: Menerapkan durasi verifikasi awal dan sistem cooldown per pekerja agar snapshot dan data pelanggaran yang sama tidak tercatat berulang kali ke database.",
          "Dashboard & Audit Pelanggaran: Dilengkapi tampilan live monitoring, tabel riwayat pelanggaran dengan tingkat risiko, filter rekaman, serta modal detail untuk audit dan verifikasi manual."
        ],
        "technologies": [
          "Python",
          "Flask",
          "YOLO",
          "OpenCV",
          "SQLite",
          "HTML5",
          "CSS3",
          "JavaScript"
        ],
        "tabs": [
          {
            "id": "stream",
            "order": "01",
            "label": "Dashboard Monitoring Stream",
            "shortLabel": "Live Stream",
            "category": "Live Monitoring",
            "subtitle": "Pemantauan Stream & Inferensi Real-Time",
            "caption": "Tampilan live stream pemantauan video dan kamera dengan visualisasi bounding box deteksi APD, status verifikasi kepatuhan, serta metrik operasional real-time.",
            "image": "assets/k3-1.webp",
            "title": "Dashboard Monitoring Stream — Deteksi Real-Time & Metrik Kepatuhan",
            "tags": [
              "Flask Stream",
              "Deteksi YOLO",
              "ByteTrack Tracking",
              "Live Bounding Box",
              "Metrik Real-Time"
            ]
          },
          {
            "id": "table",
            "order": "02",
            "label": "Tabel Log Pelanggaran",
            "shortLabel": "Log Pelanggaran",
            "category": "Audit Log",
            "subtitle": "Riwayat Pelanggaran & Analisis Risiko",
            "caption": "Tabel audit riwayat pelanggaran APD dengan tingkat risiko (Tinggi/Sedang/Rendah), ringkasan metrik kepatuhan, serta filter rekaman.",
            "image": "assets/k3-2.webp",
            "title": "Tabel Log Riwayat Pelanggaran — Analisis Tingkat Risiko & Riwayat Insiden",
            "tags": [
              "Database SQLite",
              "Klasifikasi Risiko",
              "Cooldown Anti-Spam",
              "Riwayat Pelanggaran",
              "Tabel Audit"
            ]
          },
          {
            "id": "modal",
            "order": "03",
            "label": "Modal Audit Pelanggaran",
            "shortLabel": "Modal Audit",
            "category": "Verifikasi Manual",
            "subtitle": "Snapshot Pekerja & Verifikasi Detail APD",
            "caption": "Modal inspeksi detail untuk verifikasi manual, menampilkan crop snapshot pekerja, status helm, rompi, sepatu boots, serta tombol koreksi audit.",
            "image": "assets/k3-3.webp",
            "title": "Modal Detail Audit Pelanggaran — Verifikasi Snapshot & Status Rinci APD",
            "tags": [
              "Crop Snapshot",
              "Modal Verifikasi",
              "Audit Manual",
              "Status Rinci APD",
              "Panel Inspeksi"
            ]
          }
        ]
      }
    },
    "github": null,
    "demo": null
  }
,
  {
    "id": "brew-on",
    "title": "Brew-On — Interactive Brand Experience",
    "shortTitle": "Brew-On",
    "role": "Design Simulation & Client Showcase",
    "categoryTag": "Creative Web · Next.js · Editorial Motion",
    "cardDescription": "A conceptual interactive landing page simulation for a modern cafe, created as a personal showcase to demonstrate bespoke design capability, curtain reveal scroll physics, and prospective client acquisition.",
    "description": "A conceptual interactive landing page simulation for a modern cafe, created as a personal showcase to demonstrate bespoke design capability, curtain reveal scroll physics, and prospective client acquisition.",
    "aboutText": "Brew-On was engineered as an editorial design simulation to prove how commercial cafe and hospitality brands can transcend standard templates through bespoke digital identity. It demonstrates custom kinetic motion, physics-based scroll choreography, and tactile interaction design tailored to attract high-value prospective clients seeking premium web experiences.",
    "highlightsHeading": "Key Engineering Highlights",
    "highlights": [
      "Curtain Reveal Scroll: Inspired by Studio DADO, layers fluidly unfold upon viewport progression.",
      "Framer Motion Micro-Interactions: Spring physics, botanical SVG transitions, and hover inertia.",
      "Bespoke Color Space: Warm cream (#DED6C1) and rich dark espresso (#1F150C) palette.",
      "60 FPS Native Performance: GPU-accelerated compositing and zero layout-shift architecture."
    ],
    "features": [
      "Curtain reveal scroll physics with fluid layer unfolding",
      "Framer Motion micro-interactions with spring dynamics",
      "Warm cream (#DED6C1) & dark espresso (#1F150C) palette",
      "60 FPS GPU-accelerated rendering and kinetic scroll responsiveness"
    ],
    "technologies": [
      "Next.js",
      "Framer Motion",
      "Editorial UI",
      "Tailwind CSS",
      "TypeScript",
      "Client Showcase"
    ],
    "coverImage": "assets/brew_on_ref.webp",
    "images": [
      {
        "url": "assets/brew_on_ref.webp",
        "caption": "Brew-On — Interactive Brand Experience Landing Page Simulation"
      }
    ],
    "github": null,
    "demo": "https://brew-on.vercel.app/",
    "liveUrl": "https://brew-on.vercel.app/",
    "i18n": {
      "en": {
        "title": "Brew-On — Interactive Brand Experience",
        "role": "Design Simulation & Client Showcase",
        "description": "A conceptual interactive landing page simulation for a modern cafe, created as a personal showcase to demonstrate bespoke design capability, curtain reveal scroll physics, and prospective client acquisition.",
        "aboutText": "Brew-On was engineered as an editorial design simulation to prove how commercial cafe and hospitality brands can transcend standard templates through bespoke digital identity. It demonstrates custom kinetic motion, physics-based scroll choreography, and tactile interaction design tailored to attract high-value prospective clients seeking premium web experiences."
      },
      "id": {
        "title": "Brew-On — Pengalaman Brand Interaktif",
        "role": "Simulasi Desain & Showcase Klien",
        "description": "Simulasi landing page interaktif konseptual untuk kafe modern, dibuat sebagai showcase personal untuk membuktikan kapabilitas desain bespoke, fisika curtain reveal scroll, serta akuisisi calon klien.",
        "aboutText": "Brew-On dirancang sebagai simulasi desain editorial untuk membuktikan bagaimana brand kafe dan hospitality komersial dapat melampaui template standar melalui identitas digital bespoke. Menampilkan motion kinetik kustom, koreografi scroll berbasis fisika, serta desain interaksi taktil untuk menarik calon klien potensial."
      }
    }
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PORTFOLIO_PROJECTS;
}
