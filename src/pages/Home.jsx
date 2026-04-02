import React from 'react';
import Hero from './HomeSections/Hero';
import Marquee from './HomeSections/Marquee';
import Bestsellers from './HomeSections/Bestsellers';
import BrandStory from './HomeSections/BrandStory';
import Spotlight from './HomeSections/Spotlight';
import Gifting from './HomeSections/Gifting';
import Testimonials from './HomeSections/Testimonials';
import InstagramFeed from './HomeSections/Instagram';

const Home = () => {
    return (
        <div className="flex flex-col">
            <Hero />
            <Marquee />
            <Bestsellers />
            <BrandStory />
            <Spotlight />
            <Gifting />
            <Testimonials />
            <InstagramFeed />
        </div>
    );
};

export default Home;
