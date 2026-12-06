import json
from pathlib import Path
p=Path(__file__).parent
library='https://library.ui.edu.ng/library-guide'
trans='https://ui.edu.ng/content/students-transcript'
fresh='https://ui.edu.ng/news/instructions-fresh-undergraduate-students-check-matriculation-number-and-institutional-email'
rows=[
('K1','Library registration','Students and staff need a completed library registration form and two passport photos to obtain a library ID.',library,'Registration',['register','join','sign up','get','obtain'],['library','library card','library id'],['How do I register for the library?','What do I need to register at the library?']),
('K2','Borrowing a printed book','Find the book using the catalogue, check its condition, present your library ID at circulation and ensure the loan and due date are recorded.',library,'Borrowing',['borrow','check out','take out'],['book','books','novel'],['How do I borrow a book?']),
('K3','Returning books','Return borrowed items in good condition by the due date to the lending desk that issued them. Ensure a staff member receives them.',library,'Returning of Books',['return','give back','bring back'],['book','books','novel'],['Where do I return borrowed books?']),
('K4','Undergraduate loan limit and period','Undergraduates can borrow up to four books for two weeks. A single renewal is possible if nobody else has requested the material.',library,'Borrowing — limits and duration',[],[],['How many books can an undergraduate borrow?','How long can undergraduates borrow books?','How many times can I renew a book?']),
('K5','Lost or damaged books','Report missing or damaged books promptly to the circulation desk, where payment is handled.',library,'Overdue Notices and Fines',['lost','missing','damaged','damage','report'],['book','books'],['What should I do if I lose a library book?']),
('K6','Lost property','Ask at the circulation desk about misplaced belongings. Unclaimed items are transferred to the information desk.',library,'Lost and Found Items',['lost','find','missing','collect'],['bag','phone','belongings','property','item'],['Where do I ask about lost property?']),
('K7','Library Wi-Fi','Select the UI-Library wireless network and sign in with your university account.',library,'Connecting to WiFi',['connect','access','use','join'],['wifi','wi fi','wireless','library network'],['How do I connect to library WiFi?']),
('K8','Library hours','During regular term, the guide lists weekdays 7 am–10 pm and Saturday 9 am–6 pm. During vacation, weekdays are 8 am–5 pm; the vacation schedule lists Sundays and public holidays as closed. Confirm before travelling.',library,'Opening Hours',[],[],['What are the library opening hours?','When does the library open on weekdays during term?','What are the vacation library hours?']),
('U1','Requesting an academic transcript','UI has separate online application links for undergraduate and postgraduate transcripts. Open the official Students’ Transcript page and choose the appropriate link. Internet is required to apply.',trans,'Students’ Transcript',['request','apply','obtain','get'],['transcript','transcripts'],['How do I request my transcript?']),
('U2','Finding a matric number and institutional email','New undergraduates can view their matriculation number and institutional email on the official MIS hallmatric page. Follow the university’s sign-in instructions there. Internet is required; never enter credentials into EdgeLite.',fresh,'Instructions for fresh undergraduate students',['find','check','get','view','see'],['matric number','matriculation number','institutional email','school email'],['How do I check my matriculation number?','How do I find my institutional email?'])]
pack={'name':'UI student information — unofficial pilot','as_of':'2026-12-06','docs':[],'profiles':[],'faq':[]}
for id,title,body,url,section,acts,objs,qs in rows:
 pack['docs'].append(dict(id=id,title=title,text=body,url=url,section=section,reviewed='2026-12-06'))
 if acts: pack['profiles'].append(dict(id=id,action=acts,object=objs))
 for q in qs: pack['faq'].append(dict(question=q,id=id))
pack['faq'] += [dict(question='How long is the undergraduate book loan?',id='K4'),dict(question='What time does the library close on Saturday?',id='K8')]
(p/'pack.json').write_text(json.dumps(pack,ensure_ascii=False,indent=2)+'\n')
