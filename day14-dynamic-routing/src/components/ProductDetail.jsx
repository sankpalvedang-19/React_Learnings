
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { Star, ShoppingCart } from "lucide-react";

const ProductDetail = () => {

    let { id } = useParams()

    const [singleData, setSingleData] = useState([])

    let getSingleProductData = async () => {
        try {
            let res = await axios.get(`https://fakestoreapi.com/products/${id}`)
            setSingleData(res.data)
        } catch (error) {
            console.log("Detail API se error", error)
        }
    }

    useEffect(() => {
        getSingleProductData()
    }, [])

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

            <div className="bg-white rounded-2xl shadow-lg max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden">

                {/* Product Image */}
                <div className="bg-gray-50 flex items-center justify-center p-10">
                    <img
                        src={singleData.image}
                        alt={singleData.title}
                        className="w-full max-w-sm h-96 object-contain"
                    />
                </div>

                {/* Product Details */}
                <div className="p-8 flex flex-col justify-center">

                    <p className="text-sm text-indigo-600 font-semibold uppercase tracking-wider">
                        {singleData.category}
                    </p>

                    <h1 className="text-3xl font-bold text-gray-800 mt-3">
                        {singleData.title}
                    </h1>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mt-4">
                        <div className="flex items-center gap-1 text-yellow-500">
                            <Star size={19} fill="currentColor" />
                            <span className="font-semibold text-gray-800">
                                {singleData.rating?.rate}
                            </span>
                        </div>

                        <span className="text-gray-500 text-sm">
                            ({singleData.rating?.count} reviews)
                        </span>
                    </div>

                    {/* Price */}
                    <h2 className="text-3xl font-bold text-indigo-600 mt-6">
                        ${singleData.price}
                    </h2>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed mt-5">
                        {singleData.description}
                    </p>

                    {/* Add to Cart */}
                    <button
                        className="flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition mt-8"
                    >
                        <ShoppingCart size={20} />
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
    )
}

export default ProductDetail
