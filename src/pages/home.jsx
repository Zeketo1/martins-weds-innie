import Footer from '@/components/common/footer'
import Navbar from '@/components/common/navbar'
import AboutUs from '@/components/home/about-us'
import Banner from '@/components/home/banner'
import EventSchedule from '@/components/home/event-schedule'
import Story from '@/components/home/story'
import VenueDetails from '@/components/home/venue-details'
import WeddingGuide from '@/components/home/wedding-guide'
import { useAuth } from '@/context/auth-context'
import { useLocation } from 'react-router-dom'
import React, { useEffect } from 'react'

const Home = () => {
    const { userInfo } = useAuth()
    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [location]);

    return (
        <div className='w-full max-w-[1370px] mx-auto'>
            <Navbar />
            <Banner />
            <AboutUs />
            {userInfo && <Story />}
            {userInfo && <EventSchedule />}
            {userInfo && <VenueDetails />}
            {userInfo && <WeddingGuide />}
            <Footer />
        </div>
    )
}

export default Home