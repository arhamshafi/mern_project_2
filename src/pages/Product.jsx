import React, { useState } from 'react'
import { FaStar } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { useSearchParams } from "react-router-dom"
import api from "../utils/api"
import { useEffect } from 'react';

function Product() {

    const [loader, setloader] = useState(true)
    const [Product, setproduct] = useState([])
    const [searchparam, setsearchParam] = useSearchParams();
    const [searchterm, setSearchterm] = useState(searchparam.get("search") || "")
    const [category, setcategory] = useState(searchparam.get("category") || '')
    const [sort, setsort] = useState(searchparam.get("sort") || "")
    const [min_prc, set_min_prc] = useState(searchparam.get("min_prc") || "")
    const [max_prc, set_max_prc] = useState(searchparam.get("max_prc") || "")
    const [current_page, set_current_page] = useState(1)
    const [totalPages, setTotalPages] = useState(null)
    const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Beauty'];

    ///////////////////// fetching products function /////////////

    const fetch_products = async () => {
        setloader(true)
        try {
            const params = getQueryParams()
            const res = await api.get(`/prd?${params}`)
            // console.log("product_api:", res.data);
            setproduct(res.data.products)
            setTotalPages(res.data.pagination.totalPages)
        }
        catch (err) {
            console.log("error fetching products :", err);
        }
        finally {
            setloader(false)
        }
    }

    useEffect(() => {
        fetch_products()
    }, [category, searchterm, sort, current_page, min_prc, max_prc])

    const getQueryParams = () => {
        const param = new URLSearchParams()
        if (current_page) param.set("page", current_page)
        if (searchterm) param.set("search", searchterm)
        if (sort && sort.trim() !== "") param.set("sort", sort)
        if (category) param.set("category", category)
        if (min_prc) param.set("min_prc", min_prc)
        if (max_prc) param.set("max_prc", max_prc)
        param.set('limit', 12)
        setsearchParam(param)
        return param.toString()
    }

    /////////////////////////// category///////////

    const cateory_handler = (cate) => {
        set_current_page(1)
        setcategory(cate)
    }

    //////////////////// search bar /////////////////

    const searchbarHandler = (e) => {
        set_current_page(1)
        setSearchterm(e)
    }
    ////////////////////////

    const handle_sortChange = (e) => {
        set_current_page(1)
        setsort(e)
    }
    ///////////////////////////////
    const clearFilters = () => {
        setSearchterm("");    
        setcategory("");      
        setsort("");          
        set_min_prc("");      
        set_max_prc("");      
        set_current_page(1);  
        setsearchParam(new URLSearchParams());
    };


    return (
        <div className='w-full px-5 min-h-screen pt-[60px] bg-gray-200 pb-10 '>
            <div className='w-[85%] mx-auto  mt-8 '>

                <h1 className=' text-4xl font-bold text-black underline ' >Products</h1>

                <div className='flex items-center gap-3  mt-5 '>
                    <input type="text" className='w-[250px] h-[35px] outline-none px-2 text-md rounded-lg bg-white shadow  ' onChange={(e) => searchbarHandler(e.target.value)} value={searchterm} placeholder='search' />
                    {/* <button className=' uppercase  bg-blue-800 text-white text-md cursor-pointer h-[35px] shadow px-5 rounded-lg font-bold ' onClick={searchbarHandler} >search</button> */}

                    <input list='short_list' className='border border-black/50 w-[130px] rounded-lg px-2 text-sm h-[30px] outline-none  ' placeholder='sort' onChange={(e) => handle_sortChange(e.target.value)} value={sort} />
                    <datalist id='short_list'>
                        <option value="price_asc">Price (Low → High)</option>
                        <option value="price_desc">Price (High → Low)</option>
                        <option value="name_asc">Name (A → Z)</option>
                        <option value="name_desc">Name (Z → A)</option>
                        <option value="rating">Top Rated</option>
                        <option value=" ">reset sort</option>
                    </datalist>

                    <input type="number" className='border no-spinner border-black/50 w-[130px] rounded-lg px-2 text-sm h-[30px] outline-none  ' placeholder=' $ min-price' onChange={(e) => set_min_prc(e.target.value)} value={min_prc} />
                    <input type="number" className='border no-spinner border-black/50 w-[130px] rounded-lg px-2 text-sm h-[30px] outline-none  ' placeholder=' $ max-price' onChange={(e) => set_max_prc(e.target.value)} value={max_prc} />


                    <button
                        onClick={clearFilters}
                        className="bg-red-500 text-white px-4 py-1 rounded-lg shadow hover:bg-red-600 transition-all"
                    >
                        Clear Filters
                    </button>





                </div>

                <div className='flex items-center gap-4 mt-5'>
                    <button className={` ${!category ? "text-white bg-blue-800" : "text-black bg-white"} rounded-lg px-3 cursor-pointer py-1 text-md `} onClick={() => cateory_handler("")} >All Categories</button>
                    {
                        categories.map((cat, c) => (
                            <button key={c} className={` ${category == cat ? "text-white bg-blue-800" : "text-black bg-white"} rounded-lg cursor-pointer px-3 py-1 text-md `} onClick={() => cateory_handler(cat)} >{cat}</button>
                        ))
                    }
                </div>

                <div className='mt-10 '>
                    {
                        loader ? (<div className='text-center pt-10 text-2xl animate-pulse '>loading...</div>) : (
                            Product && Product.length == 0 ? (<div className='w-full h-[60px] rounded-xl hover:opacity-80 flex items-center px-5 text-red-500 font-bold bg-red-100 border-2 border-red-400 '>
                                No Product Found !!
                            </div>) : (
                                <>
                                    <div className='flex justify-evenly items-center flex-wrap ' >
                                        {
                                            Product.map((prd, p) => (
                                                <div key={p} className='w-[330px] mt-10 h-max bg-white pt-3 pb-5 px-3 shadow-xl group rounded-xl relative  '>
                                                    <div className='w-[30px] h-[30px] rounded-full absolute top-3 right-2.5 bg-white gx_sh cursor-pointer z-10 transition-all ease-in duration-200 hover:scale-105 text-black hover:text-red-500 active:scale-100 flex justify-center items-center '> <FaHeart /> </div>
                                                    <div className='w-[30px] h-[30px] rounded-full absolute top-13 right-2.5 bg-white gx_sh cursor-pointer z-10 transition-all ease-in duration-200 hover:scale-105 text-black hover:text-blue-500 active:scale-100 flex justify-center translate-x-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 items-center' > <IoEyeSharp /> </div>
                                                    <div className='w-full h-[150px] overflow-hidden '> <img className='w-full object-contain h-full bg-white group-hover:scale-110 transition-all duration-300 ease-in-out ' src={prd.image} alt={prd.name} />  </div>
                                                    <div className='w-full h-max mt-2 flex justify-between items-center '>
                                                        <div className=' px-2 rounded-sm text-pink-600 bg-pink-600/20 tracking-[1px] capitalize '> {prd.brand} </div>
                                                        <div className='w-max flex justify-center items-center gap-1'><FaStar className='text-yellow-400 text-md' /> <p className='text-[15px] text-black/60 '>4.8 (128)</p> </div>
                                                    </div>
                                                    <h1 className='mt-2 text-black text-lg font-bold tb_sh '>{prd.name}</h1>
                                                    <p className='text-[13px] text-black/50 mt-2'>{prd.description.length > 50
                                                        ? `${prd.description.substring(0, 50)}...`
                                                        : prd.description
                                                    }</p>
                                                    <p className='text-3xl mt-2 text-green-400 font-bold'>$ {prd.price} </p>
                                                    <div className='w-full h-[50px] flex mt-3 gap-2 '>
                                                        <button className='py-1 px-8 rounded-md bg-blue-800 cursor-pointer hover:scale-102 transition-all duration-200 ease-in-out active:scale-100 text-white font-bold text-md back'>ADD TO CART</button>
                                                        <button className='py-1 px-3 text-2xl rounded-lg bg-gray-200 cursor-pointer hover:scale-102 active:scale-100 transition-all duration-200 ease-in-out '> <FaHeart /></button>
                                                    </div>
                                                </div>
                                            ))
                                        }
                                    </div>
                                    {
                                        totalPages != 1 && (
                                            <div className=' py-2 mt-10 flex items-center  '>
                                                <button className={` bg-blue-800 text-white cursor-pointer py-1 ${current_page == 1 ? "opacity-50" : "opacity-100"} px-3 rounded-md `}
                                                    disabled={current_page === 1} onClick={() => set_current_page(prev => prev - 1)}
                                                >PREV</button>
                                                <p className='px-7'> {current_page} of {totalPages} </p>
                                                <button className={` bg-blue-800 text-white py-1 px-3 cursor-pointer rounded-md ${totalPages === current_page ? "opacity-50" : "opacity-100"} `}
                                                    disabled={current_page === totalPages} onClick={() => set_current_page(prev => prev + 1)}
                                                >NEXT</button>
                                            </div>
                                        )
                                    }

                                </>
                            )
                        )
                    }





                </div>


            </div>
        </div>
    )
}

export default Product