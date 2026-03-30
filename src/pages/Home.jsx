import React from 'react'
import Hero from '../components/Hero'

const Home = () => {
    return (
        <div>
            <Hero
                title="Big Sale is Live!"
                subtitle="Discover amazing deals on top brands."
                bgImage="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
                buttonText="Shop Now"
                buttonLink="/shop"
            />
        </div>
    )
}

export default Home
