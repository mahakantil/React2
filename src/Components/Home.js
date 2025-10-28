import React from 'react';
import food1 from '../Assests/Download Steamed Momos With Chutney for free.jpg';
import food2 from '../Assests/Hot Dog Clipart in Imressive Style Art_ High-Res 4K & Vector.jpg';
import food3 from '../Assests/Pizza on whitebackground.jpg';
import food4 from '../Assests/CASTLE101 ⚜️ ICE CREAM🍦.jpg';
import food5 from '../Assests/Stir-Fried Noodles with Bell Peppers and Green Onions, Served in a White Bowl with a Transparent Background.jpg';
import food6 from '../Assests/French fries 3d icon transparent background _ Premium AI-generated image.jpg';
import food7 from '../Assests/AI generated Paneer Tikka on a White Plate on Transparent Background_.jpg';
const Home = () => {
  return (
    
    <div className="home">
      <h2>Welcome to Burrito</h2>
      <p>Delicious food made with love ❤️</p>
      <p>Welcome to [Burrito], the ultimate hotspot for spice lovers and junk food fans! Here, every bite bursts with bold flavors, crunchy goodness, and a fiery twist that keeps you coming back for more. Whether it’s cheesy fries, loaded burgers, or sizzling snacks — we serve food that’s loud, flavorful, and full of attitude. At our café, we don’t just serve meals — we serve moods. So grab your friends, turn up the heat, and taste the madness of spice and crunch like never before! 🔥🍔🌮</p>
      <div className="gallery">
       
        <img src={food1} alt="Delicious Dish 1" />
    
     <img src={food2} alt="Delicious Dish 2" />
      
        <img src={food3} alt="Delicious Dish 3" />
        
        <img src={food4} alt="Delicious Dish 4" />
       
        <img src={food5} alt="Delicious Dish 5" />
        
        <img src={food6} alt="Delicious Dish 6" />
 <img src={food7} alt="Delicious Dish 7" />


      </div>
    </div>
    
  );
};

export default Home;
