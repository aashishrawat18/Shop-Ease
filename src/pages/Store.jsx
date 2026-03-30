import React, { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import axios from 'axios'
import ProductCard from '../components/ProductCard'
import { Link, useParams } from 'react-router-dom'

const Store = () => {

  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [Categories, setCategories] = useState([]);


  function getProduct() {
    let API = "https://dummyjson.com/products"

    if (slug != null) {
      API = `https://dummyjson.com/products/category/${slug}`
    }
    axios.get(API).then(
      (response) => {
        // console.log(response.data.products);
        setProducts(response.data.products);

      }
    ).catch(
      (error) => {
        // console.log(error)
        setProducts([])
      }
    )
  }

  function getCategories() {
    axios.get("https://dummyjson.com/products/categories").then(
      (response) => {
        setCategories(response.data);

      }
    ).catch(
      (error) => {
        // console.log(error);
        setCategories([])
      }
    )
  }

  useEffect(
    () => {
      getCategories()
    },
    []
  )

  useEffect(
    () => {
      getProduct()

    },
    [slug]
  )

  return (
    <>
      <Hero
        title="Diwali offer!"
        subtitle="Discover amazing deals on top brands."
        bgImage="store.jpg"
        buttonText="Shop Now"
        buttonLink="/shop"
      />

      <div className='max-w-380 px-6 py-10 gap-8 grid grid-cols-5'>
        <div className='col-span-1'>
          <ul>
            <Link to="/store">
              <li className={`bg-blue-600 ${slug == null ? "bg-stone-700" : "bg-blue-600"} hover:bg-blue-800 hover:-translate-y-1 cursor-pointer duration-75 text-white mb-3 font-medium px-6 py-2 rounded-xl`}>All</li>
            </Link>
            {
              Categories.map((cat, index) => {
                return (
                  <Link to={`/store/${cat.slug}`}>
                    <li key={index} className={`bg-blue-600 ${slug == cat.slug ? "bg-stone-700" : "bg-blue-600"} hover:bg-blue-800 hover:-translate-y-1 cursor-pointer duration-75 text-white mb-3 font-medium px-6 py-2 rounded-xl`}>{cat.name}</li>
                  </Link>
                )
              })
            }




          </ul>
        </div>
        <div className='col-span-4'>
          <div className='mx-auto gap-10 grid grid-cols-4'>
            {
              products.map((prod) => {
                return <ProductCard
                  key={prod.id}
                  id={prod.id}
                  image={prod.thumbnail}
                  title={prod.title}
                  price={prod.price}
                  discount={prod.discountPercentage}
                />
              })
            }
          </div>
        </div>

      </div>

    </>
  )
}

export default Store
