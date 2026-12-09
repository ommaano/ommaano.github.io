/* network page: clicking a device shows what it does, its address and how to test it */
{
const DEVICES={
  internet:{name:'Internet',ip:'',what:'The outside world. The office reaches it through the router.',cmd:'ping 8.8.8.8',tip:'If the router answers but this doesn’t, call the internet provider.'},
  router:{name:'Router',ip:'192.168.1.1',what:'Connects the office to the internet and hands out addresses to the PCs.',cmd:'ping 192.168.1.1',tip:'No reply? Check the cable, then the switch.'},
  switch:{name:'Switch',ip:'192.168.1.2',what:'Connects every wired device in the office so they can talk to each other.',cmd:'ping 192.168.1.2',tip:'Check the port lights first. A dark port means a cable or port fault.'},
  pcs:{name:'Office PCs',ip:'DHCP',what:'Get their address automatically from the router.',cmd:'ipconfig /all',tip:'An address starting 169.254 means the PC didn’t get one from the router.'},
  printer:{name:'Printer',ip:'192.168.1.20',what:'Shared by everyone. A fixed address means the PCs can always find it.',cmd:'ping 192.168.1.20',tip:'Answers but won’t print? Check the queue and the driver.'},
  server:{name:'File server',ip:'192.168.1.10',what:'Holds the shared folders and the backups.',cmd:'ping 192.168.1.10',tip:'Then open \\\\192.168.1.10 in File Explorer.'},
  ap:{name:'Access point',ip:'192.168.1.3',what:'Gives laptops and phones Wi-Fi on the same network.',cmd:'ping 192.168.1.3',tip:'Wi-Fi connected but no internet? Test the router next.'},
  wireless:{name:'Wireless',ip:'laptops, phones',what:'Laptops and phones on Wi-Fi get their addresses from the router too.',cmd:'ipconfig',tip:'Forget the network and join again before anything else.'}
};
const card=document.querySelector('.dev-card'),q=s=>card.querySelector(s),buttons=[...document.querySelectorAll('.dev')];
function select(id){const d=DEVICES[id];if(!d)return;
  q('.dev-name').textContent=d.name;q('.dev-ip').textContent=d.ip;q('.dev-ip').hidden=!d.ip;
  q('.dev-what').textContent=d.what;q('.dev-cmd').textContent=d.cmd;q('.dev-tip').textContent=d.tip;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dev===id)));}
buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.dev)));
}
