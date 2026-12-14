export default {
  bride:'Ananya', groom:'Arjun',
  invite:'With the blessings of our elders, we joyfully invite you to celebrate our wedding.',
  date:'2027-02-14T10:30:00+05:30', dateText:'Sunday, 14 February 2027',
  families:[
    {title:"The bride's family", parents:'Smt. Lakshmi & Sri Ramesh Rao', line:'Beloved daughter, from Vijayawada'},
    {title:"The groom's family", parents:'Smt. Meera & Sri Suresh Sharma', line:'Beloved son, from Hyderabad'}],
  events:[
    {name:'Haldi',image:'p1.jpg',date:'12 February',time:'9:00 AM',venue:'Family home',text:'Turmeric, laughter and blessings.'},
    {name:'Mehendi',image:'p2.jpg',date:'12 February',time:'4:00 PM',venue:'Garden lawn',text:'An afternoon of henna and song.'},
    {name:'Sangeet',image:'p2.jpg',date:'13 February',time:'7:00 PM',venue:'Grand hall',text:'Both families take the floor.'},
    {name:'Wedding',image:'p3.jpg',date:'14 February',time:'10:30 AM',venue:'Main mandapam',text:'The sacred vows around the fire.'},
    {name:'Reception',image:'p4.jpg',date:'14 February',time:'7:30 PM',venue:'Grand hall',text:'Dinner and good wishes.'}],
  venue:{name:'Your Wedding Venue',address:'MG Road, Vijayawada, Andhra Pradesh, India'},
  photos:[], // couple photos for a gallery, e.g. ['us1.jpg']; put files in /public
  video:'',   // e.g. 'prewedding.mp4'
  music:'',   // e.g. 'music.mp3'; empty plays a soft built-in melody
  rsvp:{endpoint:'/api/rsvp', whatsapp:''} // form endpoint URL, or number like '9198XXXXXXXX'
}
