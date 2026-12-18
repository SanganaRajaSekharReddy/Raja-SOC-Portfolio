import React from 'react'

// Frame numbers refer to the original SafeLine + Wazuh gallery.
export const investigation = [
  {
    title:'What did the firewall block?',
    detail:'I sent a controlled cross-site scripting (XSS) test through SafeLine. The firewall recorded a block. I used its event history to check the classification and the Nginx access log to trace the request into Wazuh. An HTTP 403 on its own only tells me the server refused access.',
    frames:[6,16]
  },
  {
    title:'Why did Wazuh assign level 10?',
    detail:'I wrote a decoder to extract the source address, request path, method and response status. Of the five local rules, 100501 matched HTTP 403 at level 7. Its child rule 100504 raised the level to 10 only when the request came from my authorised test client. That distinction matters because a normal permission error could also return 403.',
    frames:[17]
  },
  {
    title:'Which event matched?',
    detail:'On 9 December 2026 the access log recorded the test GET request at 16:53:42 IST. The Wazuh alert timestamp was 16:53:43 IST. I checked the client address, the encoded query in the request path, the 403 status and the source log. They tied the alert to this lab request. The record shows a blocked attempt. It gives no evidence that a script ran.',
    frames:[18]
  },
  {
    title:'Could I undo a temporary block?',
    detail:'In a separate test on 26 November, the Active Response log recorded a firewall block at 13:06:13 and its removal at 13:07:15. I disabled automation after testing. The November log demonstrates that I could reverse the block. It does not show an automatic response to the December event.',
    frames:[19]
  },
  {
    title:'Could a client reach the application directly?',
    detail:'I restricted non-local traffic to the backend on port 8080. The protected route still returned 200 OK, while the direct connection from my test client timed out after about five seconds. I checked the firewall service as well because a timeout alone could also mean a network fault.',
    frames:[20,21]
  }
]

export default function Investigation({openFrame,index}){
  return <div className="investigation">
    <small>Investigation notes · Home lab</small>
    <h3>From a blocked request to a Wazuh alert</h3>
    <p>My question was whether I could trace a blocked request back to its source and still reach the protected application. I tested both paths in my own lab.</p>
    {investigation.map(({title,detail,frames},i)=><section key={title}>
      <h4>{title}</h4><p>{detail}</p>
      <div className="evidence">{frames.map(n=><button key={n} onClick={()=>openFrame(n-1)} aria-pressed={index===n-1}>View screenshot {n} ↑</button>)}</div>
    </section>)}
    <aside><strong>What I would test next</strong><p>I would compare routine access denials with confirmed firewall blocks across several clients, then measure how often the rule flags ordinary traffic before considering automated action.</p></aside>
  </div>
}
