export type StudentMessage = {
  id: string;
  name: string;
  /** Optional context, e.g. class section, as posted on the board. */
  note?: string;
  message: string;
  /** Voice note hosted locally in /public/audio. */
  audioSrc?: string;
  /** Display length of the voice note. */
  audioDuration?: string;
};

/**
 * Messages collected from the class Padlet board. Voice notes were downloaded
 * from the board so they keep working without Padlet's expiring links.
 */
export const studentMessages: StudentMessage[] = [
  {
    id: "msg-01",
    name: "Anshika",
    audioSrc: "/audio/anshika.mp3",
    audioDuration: "0:20",
    message:
      "Happiest birthday Rahul sir !!! I hope you have an amazing birthday filled with laughter, presents and beautiful memories! Thank you for helping me grow as a student and for being the best math and computing teacher ever!!! Have an amazing day and happy birthday once again 🎁🎁🥳🥳😃🎂",
  },
  {
    id: "msg-02",
    name: "Devansh",
    message:
      "Thank you rahul sir for always being there for me. I wish you the happiest birthday and hope you have a wonderful year ahead. You are the best teacher anyone could ever get. Wishing you the happiest birthday once again. From Devansh",
  },
  {
    id: "msg-04",
    name: "Armaan",
    audioSrc: "/audio/armaan.mp3",
    audioDuration: "0:06",
    message: `Happy Birthday, Sir!

On this special day, I wanted to take a moment to thank you for everything you have done for us. You are not just a teacher to us, you are a guide, a mentor, and someone we truly look up to.

Thank you for your patience, even when we don't understand something the first time. Thank you for explaining things again and again without ever getting angry or giving up on us. Thank you for always encouraging us to do better and for believing in us, even when we don't believe in ourselves.

Your classes are not just about lessons and books. You have taught us discipline, kindness, hard work, and how to be good human beings. The way you treat every student with respect and care has made a big difference in our lives, and we will always remember it.

I hope this year brings you good health, happiness, peace, and success in everything you do. May all your dreams come true, and may you continue to inspire many more students like you have inspired us.

Thank you for being such a wonderful teacher. We are truly lucky to have you.

Wishing you a very Happy Birthday once again.`,
  },
  {
    id: "msg-05",
    name: "Sanjam",
    audioSrc: "/audio/sunny.mp3",
    audioDuration: "0:15",
    message: "hbd rahul sir!!! i sound like im bein choked wth",
  },
  {
    id: "msg-06",
    name: "Vivaan",
    note: "67 foden the goat",
    audioSrc: "/audio/vivvan_p.mp3",
    audioDuration: "0:26",
    message: "Happy bday rahul sir (Thank you chat gpt I owe you one)",
  },
  {
    id: "msg-07",
    name: "Nayantara",
    message:
      "Happy birthday Rahul sir you have been such a great and awesome teacher in both math and computing and thank you for all that you have taught me throughout the year! 😄",
  },
  {
    id: "msg-08",
    name: "Ayantika",
    audioSrc: "/audio/ayantika.mp3",
    audioDuration: "0:38",
    message:
      "Happy birthday Rahul sir 🎊🎈!!! Thankyou for being such a wonderful math and computing teacher ❤️",
  },
  {
    id: "msg-09",
    name: "Zara",
    note: "7B",
    audioSrc: "/audio/zara-voice.mp3",
    audioDuration: "0:13",
    message: `HAPPY BIRTHDAY RAHUL SIR

Happiestttt Birthdayyyy Rahulll Sirrr 🥳🎂🎁🫶🏻 you really are the most amazing teacher ever, thank you Rahul sir, for being there with us in every maths and computing period and helping us through step-by-step and being patient with us even when our mistakes are very silly. You teaching us for the past three years has been a really big blessing because I have no clue where I'd be if you were not my maths and computing teacher. You have been the most kindest and the most amazing person to all of the kids in 7B and everywhere around the school, thank you for being our superhero and for making compromises for us, and also for helping us and standing up for us, giving us games, which is THE BEST PARTTTTTT.

Hope you are always surrounded by loving and caring people, and hope you have an amazing, incredible, and superb day on your birthday. Happy birthday, Rahul sir. We can never ever thank you enough for everything that you do for us. It's really so special to me that you are my teacher, and I'm so proud to say that you're my teacher, and I hope that we keep solving new maths problems, new computing theories and keep making new jokes and keep having a wonderful time together. I really hope you will always be my Teacher 🫶🏻✨🎂🥳🎉🎊

~ ZARA 7B`,
  },
  {
    id: "msg-11",
    name: "Raani",
    audioSrc: "/audio/raani.mp3",
    audioDuration: "0:36",
    message: "Birthday wish from Raani.",
  },
  {
    id: "msg-12",
    name: "Mahil",
    message: `Happy Birthday, Rahul Sir! 🎉

Wishing you a safe, happy and wonderful year ahead, both personally and academically.

Thank you for always being there for us, even when we get into trouble! Thank you for patiently tolerating all our mischief, every little problem we create and all the moments when we test your patience. Despite all the scoldings and chaos, you never fail to show us love, support and kindness.

At the end of the day, you continue to care for us, make us smile and spread happiness wherever you go. We are truly grateful to have a teacher like you.

May you always keep smiling and spreading joy. Wishing you good health, endless happiness and a fantastic year ahead!

Happy Birthday once again, Rahul Sir! 🎂❤️`,
  },
  {
    id: "msg-13",
    name: "Teesha",
    audioSrc: "/audio/teesha.mp3",
    audioDuration: "0:08",
    message: `Happy birthday rahul sirrrrrrrrrr 💖

Happy Birthday, Rahul Sir! ❤️

Thank you for making Maths and Computing so much more than just subjects for me. From patiently solving my endless doubts to explaining things again and again, you've always made learning easier and more enjoyable. Your guidance, patience and encouragement mean more than words can express. Thank you for being such a wonderful teacher and for always believing in us. Wishing you lots of happiness and success always! 🎂✨`,
  },
];

export const voiceNoteCount = studentMessages.filter((message) => message.audioSrc).length;
