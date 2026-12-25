// Project image indices and chapter offsets start at zero.
export const person = {
  "name": "S. Raja Sekhar Reddy",
  "role": "Entry-Level SOC Analyst",
  "email": "sekharraja4538@gmail.com",
  "github": "https://github.com/SanganaRajaSekharReddy",
  "linkedin": "https://www.linkedin.com/in/sangana-raja-sekhar-reddy-906263300/",
  "intro": "I’m Sangana Raja Sekhar Reddy, a computer science student at KSRM College of Engineering in Kadapa. I build security labs to see what happens between a user action and a security alert.",
  "focus": "In one lab I followed a blocked request from the SafeLine access log to a Wazuh alert. I documented the matching fields and checked what the alert could tell me about the web server."
};

export const skills = [
  [
    "SIEM and monitoring",
    "Splunk SPL · Wazuh · MITRE ATT&CK",
    "Compare authentication activity by user, time and source address."
  ],
  [
    "Endpoint investigation",
    "Windows Event Viewer · PowerShell · Defender",
    "Read logon events and script block logs to reconstruct activity."
  ],
  [
    "Network security",
    "pfSense · Wireshark · PCAP analysis · Nmap",
    "Check routes, inspect traffic and map services in my lab."
  ],
  [
    "Web security",
    "SafeLine WAF · Burp Suite · Nessus · OWASP Top 10",
    "Review web requests and check how security controls respond."
  ],
  [
    "Systems & scripting",
    "Python · Ubuntu · Kali Linux · Docker",
    "Set up repeatable lab environments and work with event data."
  ],
  [
    "Application development",
    "React · Node.js · PostgreSQL · Git",
    "Build authenticated apps and test how they handle sensitive actions."
  ]
];

export const projects = [
  {
    "title": "SafeLine + Wazuh",
    "category": "Monitoring",
    "tools": "SafeLine / Wazuh / Ubuntu",
    "summary": "I traced a blocked web request to a Wazuh alert and tested whether the backend was exposed.",
    "method": "I connected SafeLine’s Nginx access logs to Wazuh, built a custom decoder and added five detection rules. I checked whether a request blocked at the web layer produced an alert in Wazuh. I also tested direct access to the backend.",
    "lesson": "A blocked XSS test generated a level 10 alert. I restricted direct access to the backend, tested automatic blocking and unblocking in the lab, then switched Active Response off.",
    "repo": "https://github.com/SanganaRajaSekharReddy/SafeLine-WAF-Wazuh-SIEM",
    "photos": [
      [
        "p21-1.webp",
        "SafeLine protection dashboard"
      ],
      [
        "p21-2.webp",
        "Protected application"
      ],
      [
        "p21-3.webp",
        "Application configuration"
      ],
      [
        "p21-4.webp",
        "Attack event history"
      ],
      [
        "p21-5.webp",
        "Blocked SQL injection test"
      ],
      [
        "p21-6.webp",
        "Blocked cross-site scripting test"
      ],
      [
        "p21-7.webp",
        "HTTP flood detection"
      ],
      [
        "p21-8.webp",
        "Allow and deny events"
      ],
      [
        "p21-9.webp",
        "IP blocking history"
      ],
      [
        "p21-10.webp",
        "Deny rule event"
      ],
      [
        "p21-11.webp",
        "IP denylist settings"
      ],
      [
        "p21-12.webp",
        "Anti-bot challenges"
      ],
      [
        "p21-13.webp",
        "Anti-bot policy"
      ],
      [
        "p21-14.webp",
        "Request rate limits"
      ],
      [
        "p21-15.webp",
        "Wazuh overview"
      ],
      [
        "p21-16.webp",
        "Access log decoder"
      ],
      [
        "p21-17.webp",
        "Detection rules"
      ],
      [
        "p21-18.webp",
        "Wazuh level 10 alert"
      ],
      [
        "p21-19.webp",
        "Active Response test"
      ],
      [
        "p21-20.webp",
        "Persistent firewall protection"
      ],
      [
        "p21-21.webp",
        "Direct backend access test"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Blocked cross-site scripting test",
        "index": 5
      },
      {
        "label": "Detection rules",
        "index": 16
      },
      {
        "label": "Wazuh level 10 alert",
        "index": 17
      }
    ],
    "start": 17,
    "cover": "cover-safeline-wazuh.webp",
    "featured": true
  },
  {
    "title": "Splunk login dashboard",
    "category": "Monitoring",
    "tools": "Splunk / SPL",
    "summary": "Six panels for investigating login patterns by time, account and source.",
    "method": "I imported a sample login dataset and created SPL searches for total events, successful and failed logins, trends over time, usernames and source addresses.",
    "lesson": "The dashboard shows 300 sample events, with 169 successes and 131 failures. I used the account and source breakdowns to decide which patterns needed follow-up.",
    "repo": "https://github.com/SanganaRajaSekharReddy/soc-security-monitoring-dashboard-splunk",
    "photos": [
      [
        "p1-1.webp",
        "Six-panel SOC dashboard"
      ],
      [
        "p1-2.webp",
        "Login events in Splunk"
      ],
      [
        "p1-3.webp",
        "Successful login search"
      ],
      [
        "p1-4.webp",
        "Failed login search"
      ],
      [
        "p1-5.webp",
        "Search statistics"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Login events in Splunk",
        "index": 1
      },
      {
        "label": "Successful login search",
        "index": 2
      },
      {
        "label": "Failed login search",
        "index": 3
      },
      {
        "label": "Six-panel SOC dashboard",
        "index": 0
      }
    ],
    "start": 0,
    "cover": "cover-splunk-login-dashboard.webp",
    "featured": true
  },
  {
    "title": "Wazuh home lab",
    "category": "Monitoring",
    "tools": "Wazuh / Windows / Ubuntu",
    "summary": "Connecting a Windows endpoint and checking failed sign-in alerts.",
    "method": "I registered a Windows agent with a Wazuh manager on Ubuntu in VirtualBox. I checked the connection, recovered the manager and indexer, and investigated failed sign-ins using Event ID 4625.",
    "lesson": "A follow-up test with a nonexistent account generated four level 5 alerts under rule 60122. The events did not meet the separate brute-force correlation threshold.",
    "repo": "https://github.com/SanganaRajaSekharReddy/Wazuh-Windows-Failed-Login-Detection",
    "photos": [
      [
        "p9-1.webp",
        "Wazuh overview"
      ],
      [
        "p9-2.webp",
        "Endpoint security activity"
      ],
      [
        "p9-3.webp",
        "Event distribution"
      ],
      [
        "p9-4.webp",
        "Event search results"
      ],
      [
        "p9-5.webp",
        "Windows agent inventory"
      ],
      [
        "p9-6.webp",
        "Agent activity summary"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Windows agent inventory",
        "index": 4
      },
      {
        "label": "Endpoint security activity",
        "index": 1
      },
      {
        "label": "Event search results",
        "index": 3
      }
    ],
    "start": 3,
    "cover": "cover-wazuh-home-lab.webp",
    "featured": true
  },
  {
    "title": "PowerShell monitoring",
    "category": "Endpoint",
    "tools": "PowerShell / Wazuh",
    "summary": "Tracing script activity from a Windows event to a SIEM alert.",
    "method": "I enabled Script Block Logging, checked Event ID 4104 in Windows and configured the Wazuh agent to collect PowerShell events. I reviewed rule 91843 and its registry modification alert.",
    "lesson": "The level 3 alert came from my own configuration change. Checking the time and command explained why it fired.",
    "repo": "https://github.com/SanganaRajaSekharReddy/windows-powershell-monitoring-wazuh",
    "photos": [
      [
        "p17-2.webp",
        "Wazuh event investigation"
      ],
      [
        "p17-3.webp",
        "Windows endpoint information"
      ],
      [
        "p17-4.webp",
        "Script block logging and event checks"
      ],
      [
        "p17-1.webp",
        "Manager service and dashboard"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Script block logging and event checks",
        "index": 2
      },
      {
        "label": "Windows endpoint information",
        "index": 1
      },
      {
        "label": "Wazuh event investigation",
        "index": 0
      }
    ],
    "start": 0,
    "cover": "cover-powershell-monitoring.webp",
    "featured": true
  },
  {
    "title": "Burp Suite Web Application Security Lab",
    "category": "Web Security",
    "tools": "Burp Suite / OWASP Juice Shop / SafeLine WAF / Docker / Kali Linux",
    "summary": "Analyzing HTTP request and response behavior in an authorized local web security lab.",
    "method": "I used Burp Suite Proxy and Repeater to inspect traffic from a locally hosted OWASP Juice Shop application and established a successful HTTP baseline. I reviewed server error behavior and SafeLine WAF monitoring during controlled tests.",
    "lesson": "A successful HTTP 200 response established the baseline, while a database error was an investigation signal, not proof of full vulnerability impact. I documented defensive recommendations including parameterized queries, generic error responses and WAF log review.",
    "repo": "",
    "photos": [
      [
        "burpsuite-connectivity.webp",
        "Initial local application connection timeout"
      ],
      [
        "burpsuite-proxy-waf.webp",
        "Burp Suite Proxy and SafeLine verification timeout"
      ],
      [
        "burpsuite-http-200.webp",
        "Burp Suite Repeater: successful HTTP 200 response"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Local connectivity troubleshooting",
        "index": 0
      },
      {
        "label": "Proxy and WAF verification",
        "index": 1
      },
      {
        "label": "Successful HTTP response baseline",
        "index": 2
      }
    ],
    "start": 2,
    "cover": "burpsuite-http-200.webp",
    "featured": false
  },
  {
    "title": "SafeLine web firewall",
    "category": "Network",
    "tools": "Docker / Ubuntu / SafeLine",
    "summary": "Testing how a web application firewall handles suspicious requests.",
    "method": "I deployed SafeLine in Docker in a controlled lab and protected a Python test server. I compared the firewall event list with the server activity during simulated web attacks.",
    "lesson": "The firewall log confirmed that the test SQL injection request was blocked. A browser error alone would not have identified the control that stopped it.",
    "repo": "https://github.com/SanganaRajaSekharReddy/SafeLine-WAF-Web-Attack-Detection-and-Prevention",
    "photos": [
      [
        "p15-2.webp",
        "WAF monitoring overview"
      ],
      [
        "p15-3.webp",
        "Protected website activity"
      ],
      [
        "p15-4.webp",
        "Attack event list"
      ],
      [
        "p15-5.webp",
        "Detection detail"
      ],
      [
        "p15-6.webp",
        "Local test server activity"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Protected website activity",
        "index": 1
      },
      {
        "label": "Attack event list",
        "index": 2
      },
      {
        "label": "Detection detail",
        "index": 3
      },
      {
        "label": "Local test server activity",
        "index": 4
      }
    ],
    "start": 3,
    "cover": "cover-safeline-web-firewall.webp",
    "featured": false
  },
  {
    "title": "Security log analyzer",
    "category": "Monitoring",
    "tools": "Python / Pandas / Streamlit",
    "summary": "Reviewing authentication data, risk patterns and timelines from CSV files.",
    "method": "I worked with a Python dashboard that imports login records, groups activity by user and flags repeated failures. I compared the charts with the timeline and investigation views.",
    "lesson": "The summary chart shows where to start. The underlying event rows provide the sequence needed to explain the pattern.",
    "repo": "https://github.com/SanganaRajaSekharReddy/SOC-Monitoring-Dashboard-Security-Log-Analysis-Threat-Detection",
    "photos": [
      [
        "p14-1.webp",
        "Dashboard overview"
      ],
      [
        "p14-2.webp",
        "Risk distribution charts"
      ],
      [
        "p14-3.webp",
        "Security event timeline"
      ],
      [
        "p14-4.webp",
        "Threat analysis"
      ],
      [
        "p14-5.webp",
        "Investigation view"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Dashboard overview",
        "index": 0
      },
      {
        "label": "Security event timeline",
        "index": 2
      },
      {
        "label": "Threat analysis",
        "index": 3
      },
      {
        "label": "Investigation view",
        "index": 4
      }
    ],
    "start": 4,
    "cover": "cover-security-log-analyzer.webp",
    "featured": false
  },
  {
    "title": "VaultTrail",
    "category": "Development",
    "tools": "React / Supabase / PostgreSQL",
    "summary": "A secure document vault with revocable sharing and a tamper-evident audit trail.",
    "method": "I worked on role-based access, private file storage, file signature checks and expiring share links. I connected document actions to an append-only audit history and reviewed the continuous integration results.",
    "lesson": "Hash chaining makes changes to earlier records detectable during verification. Server-side permissions control which actions each role can take.",
    "repo": "https://github.com/SanganaRajaSekharReddy/VaultTrail",
    "photos": [
      [
        "p19-2.webp",
        "Employee dashboard"
      ],
      [
        "p19-1.webp",
        "Document vault list"
      ],
      [
        "p19-4.webp",
        "Security architecture overview"
      ],
      [
        "p19-3.webp",
        "GitHub Actions checks"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Employee dashboard",
        "index": 0
      },
      {
        "label": "Document vault list",
        "index": 1
      },
      {
        "label": "Security architecture overview",
        "index": 2
      },
      {
        "label": "GitHub Actions checks",
        "index": 3
      }
    ],
    "start": 2,
    "cover": "cover-vaulttrail.webp",
    "featured": false
  },
  {
    "title": "Wireshark traffic analysis",
    "category": "Network",
    "tools": "Wireshark / DNS / TCP",
    "summary": "Separating name lookups, connections and control messages in a packet capture.",
    "method": "I captured traffic on my own machine and used display filters to isolate DNS, TCP and ICMP traffic. I reviewed packet details and compared source and destination addresses.",
    "lesson": "Filtering the capture helped me distinguish a lookup from a connection and trace individual exchanges.",
    "repo": "https://github.com/SanganaRajaSekharReddy/network-traffic-analysis-wireshark",
    "photos": [
      [
        "p2-1.webp",
        "Packet capture overview"
      ],
      [
        "p2-2.webp",
        "DNS queries and responses"
      ],
      [
        "p2-3.webp",
        "TCP conversation view"
      ],
      [
        "p2-4.webp",
        "ICMPv6 filter"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Packet capture overview",
        "index": 0
      },
      {
        "label": "DNS queries and responses",
        "index": 1
      },
      {
        "label": "TCP conversation view",
        "index": 2
      },
      {
        "label": "ICMPv6 filter",
        "index": 3
      }
    ],
    "start": 1,
    "cover": "cover-wireshark-traffic-analysis.webp",
    "featured": false
  },
  {
    "title": "Mini SIEM",
    "category": "Monitoring",
    "tools": "Python / Flask",
    "summary": "Turning sample SSH and web access logs into a threat dashboard.",
    "method": "I used a Python and Flask dashboard to review authentication failures, source addresses and event timelines across sample SSH and Apache logs.",
    "lesson": "The dashboard separates the raw event count from alerts. I could follow a highlighted source back to the activity that raised it.",
    "repo": "https://github.com/SanganaRajaSekharReddy/SIEM-Security-Monitoring-and-Alert-System",
    "photos": [
      [
        "p13-1.webp",
        "Event totals, alert timeline and source activity"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Event totals, alert timeline and source activity",
        "index": 0
      }
    ],
    "start": 0,
    "cover": "cover-mini-siem.webp",
    "featured": false
  },
  {
    "title": "Windows log analysis",
    "category": "Endpoint",
    "tools": "Wazuh / Event Viewer / Windows",
    "summary": "Seven investigations into sign-ins, account lockouts and scheduled tasks.",
    "method": "I compared Windows Security events with Wazuh records to trace successful and failed sign-ins, a locked account and a new scheduled task.",
    "lesson": "The account, logon type and failure reason helped me tell a service logon from a user session and explain why Windows rejected a Guest login.",
    "featured": false,
    "repo": "",
    "relatedRepos": [
      {
        "title": "Scheduled task monitoring",
        "repo": "https://github.com/SanganaRajaSekharReddy/windows-scheduled-task-monitoring-wazuh",
        "start": 0,
        "count": 4,
        "method": "I enabled Windows auditing and created a test task. I checked Event ID 4698 in Windows Security and used Wazuh to inspect the collected event.",
        "lesson": "The record confirmed task creation. Understanding who scheduled it and what it runs is essential before treating it as suspicious."
      },
      {
        "title": "Repeated login failures",
        "repo": "https://github.com/SanganaRajaSekharReddy/Wazuh-Windows-Brute-Force-Monitoring",
        "start": 4,
        "count": 5,
        "method": "I generated failed sign-ins on a lab machine and searched Wazuh for Event ID 4625. I compared event details and timing across the repeated attempts.",
        "lesson": "Repetition gave me a reason to investigate. I still needed account, source and timing context to distinguish a test from an actual incident."
      },
      {
        "title": "Account lockout analysis",
        "repo": "https://github.com/SanganaRajaSekharReddy/Wazuh-Windows-Account-Lockout-Monitoring",
        "start": 9,
        "count": 7,
        "method": "I checked the account lockout threshold, searched for Event ID 4740 and reviewed the account and event information in Wazuh and Event Viewer.",
        "lesson": "The lockout event identified the affected account. Reviewing earlier login failures helped explain what preceded it."
      },
      {
        "title": "Successful login monitoring",
        "repo": "https://github.com/SanganaRajaSekharReddy/Wazuh-Windows-Successful-Login-Monitoring",
        "start": 16,
        "count": 7,
        "method": "I checked that the agent was connected and reviewed Event ID 4624. I looked for account, time and logon type in collected records.",
        "lesson": "A successful logon can come from a service or a person. I used the type and account together to interpret the event."
      },
      {
        "title": "Windows security logs",
        "repo": "https://github.com/SanganaRajaSekharReddy/windows-security-log-analysis",
        "start": 23,
        "count": 6,
        "method": "I used Windows Event Viewer to filter the Security log for Event IDs 4624 and 4625. I opened individual records to compare the account, status and type of logon.",
        "lesson": "The two event IDs separate successful logons from failures. The event fields explain the context of each result."
      },
      {
        "title": "Failed network logon",
        "repo": "https://github.com/SanganaRajaSekharReddy/windows-failed-login-investigation",
        "start": 29,
        "count": 2,
        "method": "I inspected a 4625 record in Event Viewer, including the account, logon type, authentication package and network fields.",
        "lesson": "Windows rejected the network logon because the Guest account was disabled. That distinction matters when reviewing a failure alert."
      },
      {
        "title": "Windows service logon",
        "repo": "https://github.com/SanganaRajaSekharReddy/windows-successful-login-investigation",
        "start": 31,
        "count": 2,
        "method": "I checked the account, logon type, process and authentication package recorded in a successful login event.",
        "lesson": "The SYSTEM account, logon type 5 and services.exe pointed to a service starting rather than a person signing in."
      }
    ],
    "steps": [
      {
        "label": "Scheduled task monitoring",
        "index": 0
      },
      {
        "label": "Repeated login failures",
        "index": 4
      },
      {
        "label": "Account lockout analysis",
        "index": 9
      },
      {
        "label": "Successful login monitoring",
        "index": 16
      },
      {
        "label": "Windows security logs",
        "index": 23
      },
      {
        "label": "Failed network logon",
        "index": 29
      },
      {
        "label": "Windows service logon",
        "index": 31
      }
    ],
    "photos": [
      [
        "p16-3.webp",
        "Threat hunting dashboard"
      ],
      [
        "p16-1.webp",
        "Wazuh overview"
      ],
      [
        "p16-2.webp",
        "Windows auditing and the agent"
      ],
      [
        "p16-4.webp",
        "Collected event fields"
      ],
      [
        "p10-2.webp",
        "Threat hunting overview"
      ],
      [
        "p10-1.webp",
        "Wazuh monitoring summary"
      ],
      [
        "p10-3.webp",
        "Authentication event fields"
      ],
      [
        "p10-4.webp",
        "Event ID and metadata"
      ],
      [
        "p10-5.webp",
        "Sign-in failure details"
      ],
      [
        "p12-5.webp",
        "Event 4740 search result"
      ],
      [
        "p12-1.webp",
        "Endpoint security dashboard"
      ],
      [
        "p12-2.webp",
        "Account event fields"
      ],
      [
        "p12-3.webp",
        "Lockout message"
      ],
      [
        "p12-4.webp",
        "Wazuh alert rule"
      ],
      [
        "p12-6.webp",
        "Event timeline"
      ],
      [
        "p12-7.webp",
        "Windows Event Viewer confirmation"
      ],
      [
        "p11-1.webp",
        "Windows security events"
      ],
      [
        "p11-2.webp",
        "Threat hunting overview"
      ],
      [
        "p11-3.webp",
        "Collected event list"
      ],
      [
        "p11-4.webp",
        "Logon fields"
      ],
      [
        "p11-5.webp",
        "Authentication details"
      ],
      [
        "p11-6.webp",
        "Agent overview"
      ],
      [
        "p11-7.webp",
        "Agent security summary"
      ],
      [
        "p3-2.webp",
        "Event 4624 filter"
      ],
      [
        "p3-3.webp",
        "Event 4625 filter"
      ],
      [
        "p3-4.webp",
        "Security log entries"
      ],
      [
        "p3-5.webp",
        "Successful logon properties"
      ],
      [
        "p3-6.webp",
        "Failure reason and event properties"
      ],
      [
        "p3-1.webp",
        "Filtered security log"
      ],
      [
        "p5-1.webp",
        "Failed sign-in properties"
      ],
      [
        "p5-2.webp",
        "Source and authentication information"
      ],
      [
        "p6-1.webp",
        "Successful logon properties"
      ],
      [
        "p6-2.webp",
        "Service logon and process fields"
      ]
    ],
    "start": 0,
    "flow": [],
    "cover": "cover-windows-log-analysis.webp"
  },
  {
    "title": "Nmap service inventory",
    "category": "Network",
    "tools": "Nmap / Windows",
    "summary": "Documenting listening ports and services on my own lab computer.",
    "method": "I checked my local Windows host and compared the service information with the software I had installed, including Splunk and PostgreSQL.",
    "lesson": "I recorded a baseline for future comparison. Identifying the service behind a port gave me more context than the port number alone.",
    "repo": "https://github.com/SanganaRajaSekharReddy/nmap-network-scanning",
    "photos": [
      [
        "p4-5.webp",
        "Local service inventory"
      ],
      [
        "p4-2.webp",
        "Localhost scan overview"
      ],
      [
        "p4-3.webp",
        "Service detection results"
      ],
      [
        "p4-4.webp",
        "PostgreSQL service check"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Localhost scan overview",
        "index": 1
      },
      {
        "label": "Service detection results",
        "index": 2
      },
      {
        "label": "PostgreSQL service check",
        "index": 3
      }
    ],
    "start": 2,
    "cover": "cover-nmap-service-inventory.webp",
    "featured": false
  },
  {
    "title": "Windows connection review",
    "category": "Network",
    "tools": "Netstat / Tasklist",
    "summary": "Linking network connections to processes on a Windows endpoint.",
    "method": "I reviewed active connections, separated established sessions and matched process IDs with Tasklist to find which application owned a connection.",
    "lesson": "I associated an example connection with a running application. A remote address alone was insufficient to classify it as malicious.",
    "repo": "https://github.com/SanganaRajaSekharReddy/suspicious-network-connection-investigation",
    "photos": [
      [
        "p7-1.webp",
        "Local connection table"
      ],
      [
        "p7-2.webp",
        "Active sockets and process IDs"
      ],
      [
        "p7-3.webp",
        "Listening sockets"
      ],
      [
        "p7-6.webp",
        "Established connection review"
      ],
      [
        "p7-7.webp",
        "Process lookup output"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Active sockets and process IDs",
        "index": 1
      },
      {
        "label": "Established connection review",
        "index": 3
      },
      {
        "label": "Process lookup output",
        "index": 4
      }
    ],
    "start": 4,
    "cover": "cover-windows-connection-review.webp",
    "featured": false
  },
  {
    "title": "DNS cache investigation",
    "category": "Network",
    "tools": "Windows / DNS",
    "summary": "Comparing a fresh lookup with records already cached by Windows.",
    "method": "I inspected a lookup for example.com, then compared cached records, record types and time-to-live values on the endpoint.",
    "lesson": "A lookup returned multiple addresses. I learned to check record type and expiry before drawing conclusions about network activity.",
    "repo": "https://github.com/SanganaRajaSekharReddy/windows-dns-cache-investigation",
    "photos": [],
    "flow": [
      "Domain lookup",
      "DNS response",
      "Cached records",
      "TTL review"
    ],
    "steps": [],
    "start": 0,
    "cover": "cover-dns-cache-investigation.webp",
    "featured": false
  },
  {
    "title": "pfSense + Wazuh SOC Lab",
    "slug": "pfsense-network-lab",
    "category": "Network",
    "tools": "pfSense / Wazuh / VirtualBox / Kali Linux / Ubuntu / tcpdump",
    "summary": "Segmented a virtual LAN and DMZ, validated firewall access controls, and traced blocked traffic into Wazuh through syslog.",
    "method": "I built an authorized VirtualBox lab with Kali Linux in the LAN and an Ubuntu test web service in the DMZ. I compared allowed and blocked HTTP requests with pfSense logs, corrected rule order and a secondary-adapter return route, and restored internet and DNS connectivity. I configured remote syslog, verified delivery with tcpdump, and confirmed raw pfSense filterlog events in the Wazuh JSON archive.",
    "lesson": "A timeout alone did not prove firewall enforcement; correlating the connection with firewall and Wazuh evidence established where traffic was blocked. I verified log ingestion, not custom automated pfSense alerting. Seven reviewed screenshots are shown here; the full 37-image evidence archive remains private.",
    "repo": "",
    "photos": [
      [
        "pfsense-wazuh-web-service.webp",
        "Ubuntu test HTTP service running in the DMZ"
      ],
      [
        "pfsense-wazuh-test-rule.webp",
        "Temporary HTTP block rule during controlled validation (pending changes)"
      ],
      [
        "pfsense-wazuh-http-validation.webp",
        "Allowed HTTP request followed by timeout during block test"
      ],
      [
        "pfsense-wazuh-firewall-logs.webp",
        "Filtered pfSense ICMP pass and block records"
      ],
      [
        "pfsense-wazuh-service-health.webp",
        "Ubuntu DMZ route and active Wazuh manager, indexer and dashboard"
      ],
      [
        "pfsense-wazuh-syslog-capture.webp",
        "tcpdump confirms syslog datagrams arriving at the Wazuh host"
      ],
      [
        "pfsense-wazuh-archive-evidence.webp",
        "Original archived pfSense filterlog entries and Wazuh manager restart"
      ]
    ],
    "flow": [
      "Kali LAN",
      "pfSense policy",
      "Ubuntu DMZ",
      "pfSense syslog to Wazuh"
    ],
    "steps": [
      {
        "label": "Test web service in DMZ",
        "index": 0
      },
      {
        "label": "HTTP allow and block validation",
        "index": 2
      },
      {
        "label": "Correlate firewall log records",
        "index": 3
      },
      {
        "label": "Wazuh services active",
        "index": 4
      },
      {
        "label": "Confirm syslog packet delivery",
        "index": 5
      },
      {
        "label": "Review archived firewall events",
        "index": 6
      }
    ],
    "start": 5,
    "cover": "cover-pfsense-network-lab.webp",
    "featured": false
  },
  {
    "title": "CineVerse",
    "category": "Development",
    "tools": "React / Express / PostgreSQL",
    "summary": "Handling seat selection and reservations during a movie booking.",
    "method": "I built an authenticated movie booking flow with showtimes, seat selection, temporary holds and a confirmation key that prevents duplicate bookings on retries.",
    "lesson": "I tested the booking flow with two users. A held seat stays unavailable during the two-minute timer and becomes available again when the reservation expires.",
    "repo": "",
    "photos": [
      [
        "p22-2.webp",
        "CineVerse homepage"
      ],
      [
        "p22-3.webp",
        "Now showing"
      ],
      [
        "p22-8.webp",
        "Movie details"
      ],
      [
        "p22-9.webp",
        "Available showtimes"
      ],
      [
        "p22-10.webp",
        "Interactive seat selection"
      ],
      [
        "p22-11.webp",
        "Reservation countdown"
      ],
      [
        "p22-12.webp",
        "Booking confirmation"
      ],
      [
        "p22-13.webp",
        "Booking history"
      ],
      [
        "p22-14.webp",
        "Booked seats"
      ],
      [
        "p22-15.webp",
        "Second user selecting seats"
      ],
      [
        "p22-16.webp",
        "Temporarily held seats"
      ],
      [
        "p22-17.webp",
        "Released seats"
      ]
    ],
    "flow": [],
    "steps": [
      {
        "label": "Interactive seat selection",
        "index": 4
      },
      {
        "label": "Reservation countdown",
        "index": 5
      },
      {
        "label": "Booking confirmation",
        "index": 6
      },
      {
        "label": "Booking history",
        "index": 7
      }
    ],
    "start": 4,
    "cover": "cover-cineverse.webp",
    "featured": false
  },
  {
    "title": "TrustVault",
    "category": "Development",
    "tools": "React / Node.js / PostgreSQL",
    "summary": "Managing access to shared documents and tracking sensitive actions.",
    "method": "I implemented JWT authentication, bcrypt password hashing, role checks, CSRF protection and rate limits. I used SHA-256 hash chaining to connect audit entries.",
    "lesson": "The application checks permissions before document actions. A separate audit trail records those actions for later review.",
    "repo": "",
    "photos": [],
    "flow": [
      "Sign in",
      "Check permissions",
      "Document action",
      "Audit record"
    ],
    "steps": [],
    "start": 0,
    "cover": "cover-trustvault.webp",
    "featured": false
  },
  {
    "title": "Bank loan manager",
    "category": "Development",
    "tools": "Python",
    "summary": "A Python project for tracking payments and loan balances.",
    "method": "I implemented installment calculations and recorded regular, partial and full payments with a date and time for each transaction.",
    "lesson": "Tracking the outstanding balance alongside the payment history made it possible to review how an individual payment changed the balance.",
    "repo": "https://github.com/SanganaRajaSekharReddy/Bank-Loan-Management-System",
    "photos": [],
    "flow": [
      "Loan details",
      "EMI calculation",
      "Record payment",
      "Update balance"
    ],
    "steps": [],
    "start": 0,
    "cover": "cover-bank-loan-manager.webp",
    "featured": false
  }
];

export const experience = [
  [
    "Cybersecurity Intern",
    "Bharath Care Life Line Foundation",
    "August 2026 · 45 days. I used SPL to investigate failed logins, PowerShell activity and Defender alerts in Windows logs. I practiced tuning detection rules and documented simulated incidents in a SIEM capstone report."
  ]
];

export const education = [
  [
    "B.Tech · Computer Science & Engineering",
    "KSRM College of Engineering, Kadapa",
    "Expected 2027 · CGPA 7.2/10"
  ],
  [
    "Intermediate",
    "Sri Gayathri Intermediate College",
    "2023"
  ],
  [
    "SSC",
    "Keshava Reddy School",
    "2021"
  ]
];

export const certificates = [
  ["Junior Cybersecurity Analyst Career Path Exam", "Cisco Networking Academy", "18 Dec 2026", "cisco-junior-analyst.webp", "Career path exam"],
  ["Foundations of Operationalizing MITRE ATT&CK v19", "AttackIQ Academy", "18 Dec 2026", "attackiq-mitre-v19.webp", "Course completion · 13 CPE credits"],
  ["Introduction to Network Analysis", "Centri", "18 Dec 2026", "centri-network-analysis.webp", "Course completion"],
  ["Cybersecurity Fundamentals", "IBM SkillsBuild", "18 Dec 2026", "ibm-cybersecurity.webp", "Digital badge"],
  ["Certified System Administrator (CSA)", "ServiceNow", "21 May 2026", "servicenow-csa.webp", "Certification"],
  ["Python Essentials 1", "Cisco Networking Academy", "13 Oct 2026", "cisco-python-essentials-1.webp", "Course completion"],
  ["Introduction to Snowflake", "DataCamp", "30 Oct 2026", "datacamp-snowflake.webp", "Course completion"]
];

export const events = [
  [
    "WATCH",
    "Monitoring sign-in events",
    "",
    "#c6a2ff"
  ],
  [
    "ERROR",
    "Access denied · HTTP 403",
    "ACCESS DENIED",
    "#ff8195"
  ],
  [
    "ALERT",
    "Repeated login failures",
    "LOGIN FAILED",
    "#ffc785"
  ],
  [
    "TRACE",
    "Reviewing 192.0.2.7",
    "",
    "#9bcfff"
  ],
  [
    "BLOCK",
    "Suspicious session blocked",
    "SESSION BLOCKED",
    "#76ebc4"
  ],
  [
    "OK",
    "Incident logged in lab",
    "",
    "#76ebc4"
  ]
];
