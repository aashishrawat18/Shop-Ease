import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios';

const DynamicPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({ reviews: [] }); // ✅ prevent map error

  function getProduct() {
    axios.get(`https://dummyjson.com/products/${id}`).then(
      (response) => {
        setProduct(response.data)
      }
    ).catch(
      (error) => {
        setProduct({})
      }
    )
  }

  useEffect(
    () => {
      getProduct()
    },
    []
  )

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-10 bg-white shadow-xl rounded-2xl p-6">

        <div className="flex justify-center items-center">
          <img
            src={product?.thumbnail}
            alt={product.title}
            className="w-80 rounded-xl shadow-md hover:scale-105 transition duration-300"
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-gray-800">
            {product.title}
          </h2>

          <p className="text-gray-600">{product.description}</p>

          <p className="text-sm text-gray-500">
            Brand: <span className="font-medium">{product.brand}</span>
          </p>

          <p className="text-sm text-gray-500">
            Category: <span className="font-medium capitalize">{product.category}</span>
          </p>

          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-green-600">
              ${product.discountedPrice}
            </span>
            <span className="text-gray-400 line-through">
              ${product.price}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-lg">
              ⭐ {product.rating}
            </span>
            <span className="text-gray-500 text-sm">
              ({product?.reviews?.length} Reviews)
            </span>
          </div>

          <p className="text-sm">
            Availability:{" "}
            <span className="text-green-600 font-medium">
              {product.availabilityStatus}
            </span>
          </p>

          <p className="text-sm text-gray-600">
            🚚 {product.shippingInformation}
          </p>

          <p className="text-sm text-gray-600">
            🛡️ {product.warrantyInformation}
          </p>

          <button className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition duration-300">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-4">Customer Reviews</h3>

        <div className="space-y-4">
          {product.reviews.map((review, index) => (
            <div
              key={index}
              className="border p-4 rounded-xl shadow-sm bg-gray-50"
            >
              <div className="flex justify-between items-center">
                <h4 className="font-medium">{review.reviewerName}</h4>
                <span className="text-yellow-500">⭐ {review.rating}</span>
              </div>
              <p className="text-gray-600 mt-2">{review.comment}</p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(review.date).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DynamicPage