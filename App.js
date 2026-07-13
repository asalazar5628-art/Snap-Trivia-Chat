import React, { useState, useCallback, useEffect } from "react";
import { GiftedChat } from "react-native-gifted-chat";
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const CHATBOT_USER_OBJ = {
  _id: 2,
  name: "React Native Chatbot",
  avatar: "https://loremflickr.com/140/140",
};


const triviaObj = [
  {
    question: `Who wrote the classic play Romeo and Juliet? ( Just his last name )`,
    answer: 'Shakespeare',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/William_Shakespeare_by_John_Taylor%2C_edited.jpg/960px-William_Shakespeare_by_John_Taylor%2C_edited.jpg'
  },
  {
    question: `Which planet in our solar system is known for its large rings?`,
    answer: 'Saturn',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Meteosat-12-fci-march-equinox-2025-noon.jpg/330px-Meteosat-12-fci-march-equinox-2025-noon.jpg'
  },
  {
    question: `What's the name of Batmans hometown`,
    answer: 'Gotham',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh6xUT-bcaYHhrrva6HQ3uP7Zu-DUxRC_u9UEzOcsPDriMqSAES7MD_hzQ&s=10'
  }
]

export default function App() {
  const [messages, setMessages] = useState([]);
  const [play, setPlay] = useState(false);
  const [index, setIndex] = useState(0);
  const [playAgain, setPlayAgain] = useState(false);


  useEffect(() => {
    if (messages.length < 1) {
      // Add a "starting message" when chat UI first loads
      addBotMessage(
        "Hello, welcome to simple trivia! Say 'Yes' when you're ready to play!",
      );

      setPlayAgain(true);
    }
  }, []);

  const addNewMessage = (newMessages) => {
    setMessages((previousMessages) => {
      //console.log("PREVIOUS MESSAGES:", previousMessages);
      //console.log("NEW MESSAGE:", newMessages);
      return GiftedChat.append(previousMessages, newMessages);
    });
  };

  const addBotMessage = (text, avatarUrl) => {
    addNewMessage([
      {
        _id: Math.round(Math.random() * 1000000),
        text: text,
        createdAt: new Date(),
        user: {
          ...CHATBOT_USER_OBJ,
          avatar: avatarUrl,
        },
      },
    ]);
  };

  const playGame = () => {
    setPlay(true)
    setPlayAgain(false);
    setIndex(0);


    addBotMessage(triviaObj[0].question, triviaObj[0].avatar)

  }

  const respondToUser = (userMessages) => {
    //console.log("Recent user msg:", userMessages[0].text);
   
    if(playAgain){
      if(
        userMessages[0].text.toLowerCase().trim() === 'yes' || 
        userMessages[0].text.toLowerCase().trim() === 'play again'
      ){
        playGame();
      }else{
        addBotMessage(`Thank you!`)
        setPlayAgain(false)
      }

      return;
    };

    if(play){
      if(userMessages[0].text.toLowerCase().trim() === triviaObj[index].answer.toLocaleLowerCase().trim()){
        addBotMessage("YOU GOT IT!!!😄", triviaObj[index].avatar)
      }else{
        addBotMessage(`Are you stupid? The answer was ${triviaObj[index].answer}`)
      }

      let currIndex = index + 1
      if(currIndex < triviaObj.length){
        setIndex(currIndex)
        setTimeout(() => {
          addBotMessage(triviaObj[currIndex].question, triviaObj[currIndex].avatar)
        }, 1000)
      }else{
        setPlay(false)
        setPlayAgain(true)

        setTimeout(() => {

          addBotMessage(`Thats all I got, if you want to play again then type 'Play again'`);
        }, 1000)
      }

      return;
    }

  }

  const onSend = useCallback((messages = []) => {
    addNewMessage(messages);
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1}}>
        <GiftedChat
          messages={messages}
          onSend={(messages) => {
            onSend(messages);
            // Wait a sec before responding
            setTimeout(() => respondToUser(messages), 1000);
          }}
          user={{
            _id: 1,
            name: "Chilla",
          }}
          renderUsernameOnMessage={true}
        />
      </SafeAreaView> 
    </SafeAreaProvider>
  );
}

// Workaround to hide an unnessary warning about defaultProps
const error = console.error;
console.error = (...args) => {
  if (/defaultProps/.test(args[0])) return;
  error(...args);
};