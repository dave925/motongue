window.AppData = (function () {
  var languages = [
    { id: 'twi', name: 'Twi', levels: ['Beginner','Intermediate','Advanced'], price: 80, durationWeeks: 8, color: '#FFD700' },
    { id: 'ga', name: 'Ga', levels: ['Beginner','Intermediate','Advanced'], price: 85, durationWeeks: 8, color: '#B22222' },
    { id: 'fante', name: 'Fante', levels: ['Beginner','Intermediate','Advanced'], price: 80, durationWeeks: 8, color: '#006400' },
    { id: 'ewe', name: 'Ewe', levels: ['Beginner','Intermediate','Advanced'], price: 90, durationWeeks: 8, color: '#1d4ed8' }
  ];

  var tutors = [
    { id: 1, name: 'Ama Boateng', language: 'Twi', avatar: 'https://i.pravatar.cc/88?img=5', rating: 4.8, bio: 'Native Twi tutor with 5+ years experience', availability: ['Mon','Wed','Fri'] },
    { id: 2, name: 'Yaw Mensah', language: 'Ga', avatar: 'https://i.pravatar.cc/88?img=12', rating: 4.6, bio: 'Ga language coach and cultural guide', availability: ['Tue','Thu'] },
    { id: 3, name: 'Esi Quayson', language: 'Fante', avatar: 'https://i.pravatar.cc/88?img=15', rating: 4.7, bio: 'Fante specialist focusing on beginners', availability: ['Sat'] },
    { id: 4, name: 'Kwame Torgbor', language: 'Ewe', avatar: 'https://i.pravatar.cc/88?img=22', rating: 4.9, bio: 'Ewe teacher with interactive methods', availability: ['Mon','Thu','Sun'] }
  ];

  return { languages: languages, tutors: tutors };
})();


