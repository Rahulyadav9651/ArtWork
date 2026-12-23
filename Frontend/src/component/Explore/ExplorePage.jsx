
import React, { useEffect, useState } from 'react'
import mar from "../../assets/Mar.png"
import { fetchByCategory } from '../../services/opertions/ArtWork';
import {useDispatch, useSelector} from "react-redux"
import {Waypoints,Upload} from "lucide-react"
import { categorySearch } from '../../services/opertions/ArtWork';
import CategoryCard from './CategoryCard';
import { mostLike } from '../../services/opertions/ArtWork';
import { fetchOldArt } from '../../services/opertions/ArtWork';
import shareCreativity from "../../assets/Share.png"
import { Link } from 'react-router-dom';
import { ImPriceTags } from "react-icons/im";
import { topArtist } from '../../services/opertions/authAPI';
import Footer from "../pages/Footer"
const CATEGORIES = ["Sketches", "Illustrations", "Canvas Paintings", "Sticker"];

const TAG=["Nuture","Digital","pencil sketch","portrait","photoshop","nature",
"Aesthetic","Fantasy","Landscape"
]

const ExplorePage = () => {
  const dispatch= useDispatch();

  const [categoryData, setCategory]= useState();
  const [selectCategory, setSelectCategory]= useState("Sketches");
  const [data, setData]= useState([]);
  const {Latestdata}= useSelector((state)=>state.art);
  const [mostLiked, setMostLiked] = useState();
  const [oldArt, setOldArt] = useState();
  const [topArtists, setTopArtists] = useState([]);

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const result = await dispatch(topArtist());
        setTopArtists(result);
      } finally {
        setLoading(false);
      }
    };

    fetchArtists();
  }, [dispatch]);

  console.log("fds",topArtists)

  useEffect(()=>{
    const Categorydata= async()=>{
      const data= await dispatch(fetchByCategory());
      setCategory(data);
    }
    Categorydata();
  },[])

  // useEffect(()=>{
  //   const fetchData= async ()=>{
  // const response= await dispatch(categorySearch(selectCategory))
  // setData(response);
  //   }
  //   fetchData();
  // },[selectCategory])

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchData = async () => {
      if (!selectCategory) {
        setData([]);
        return;
      }

      try {
        setLoading(true);
        setError("");

        console.log("Selected category:", selectCategory);

        const response = await dispatch(categorySearch(selectCategory));

        if (isActive) {
          console.log("Category response:", response);
          setData(Array.isArray(response) ? response : []);
        }
      } catch (error) {
        console.error("Category fetching failed:", error);

        if (isActive) {
          setData([]);
          setError(error?.message || "Unable to fetch artworks");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isActive = false;
    };
  }, [dispatch, selectCategory]);

  useEffect(() => {
    const fetchMostLiked = async () => {
      const result = await dispatch(mostLike());
      setMostLiked(result || []);
    };

    fetchMostLiked();
  }, [dispatch]);

  useEffect(() => {
    const getOldArt = async () => {
      const result = await dispatch(fetchOldArt());
      setOldArt(result);
    };

    getOldArt();
  }, [dispatch]);

  return (
    <div className='flex w-full min-w-0 flex-col overflow-x-hidden'>

      {/* HERO SECTION */}

      <section className="relative grid min-h-[220px] grid-cols-[1.1fr_0.9fr] items-center gap-2 overflow-hidden px-3 py-5 sm:min-h-[280px] sm:grid-cols-2 sm:gap-6 sm:px-6 sm:py-7 md:min-h-[320px] md:gap-8 md:px-8 lg:gap-12">

        {/* Left: Hero Content */}
        <div className="relative z-10 flex min-w-0 flex-col items-start gap-2 sm:gap-4 lg:gap-5">

          <span className="inline-flex items-center rounded-full border border-[#EFC7AB] bg-[#F9E5D5] px-2 py-1 text-[9px] font-bold tracking-wider text-[#9B431F] sm:px-4 sm:py-2 sm:text-xs">
            EXPLORE · BE INSPIRED
          </span>

          <h1 className="font-serif text-2xl font-bold leading-[1.05] tracking-tight text-[#211C1A] sm:text-4xl md:text-5xl lg:text-6xl">
            Discover Amazing{" "}
            <span className="text-[#E85B19]">Art</span>
          </h1>

          <p className="max-w-md text-xs leading-5 text-[#74675D] sm:text-sm sm:leading-6 md:text-base lg:text-lg lg:leading-7">
            Explore a world of creativity. Find artwork that inspires,
            connects, and speaks to you.
          </p>

          {/* Search bar can go here */}

        </div>

        {/* Right: Hero Artwork */}
        <div className="relative mx-auto h-[150px] w-full min-w-0 sm:h-[250px] md:h-[320px] lg:h-[380px]">

          {/* Orange Glow */}
          <div
            aria-hidden="true"
            className="absolute right-1 top-4 h-24 w-24 rounded-full bg-[#E85B19]/20 blur-3xl sm:right-4 sm:h-48 sm:w-48"
          />

          {/* Abstract Shape */}
          {/* <div
            aria-hidden="true"
            className="absolute right-8 top-8 h-56 w-56 rotate-12 rounded-[40%] bg-[#E85B19]"
          /> */}

          {/* Artwork */}
          <img
            src={mar}
            alt="Classical marble sculpture with expressive orange artwork"
            fetchPriority="high"
            className="relative z-10 h-full w-full rounded-xl object-cover mix-blend-multiply sm:rounded-2xl"
          />

        </div>

      </section>

      {/* Categories */}

      <section className="mx-3 flex min-w-0 flex-col gap-3 sm:mx-5 sm:gap-5">

        {/* Section Heading */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="h-6 w-1.5 bg-[#E85B19] sm:h-8 sm:w-2.5" />

          <h2 className="font-serif text-lg font-semibold text-[#211C1A] sm:text-xl md:text-2xl">
            Browse by Category
          </h2>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">

          {Array.isArray(categoryData) && categoryData.length > 0 ? (
            categoryData.map((data, index) => (
              <div
                key={data._id || `${data.category}-${index}`}
                className="group relative h-28 cursor-pointer overflow-hidden rounded-xl border border-[#EEE1D4] bg-[#F3E8DC] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-36 md:h-44"
              >
                <img
                  src={data.imageUrl}
                  alt={data.category || "Artwork category"}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                {/* Category Name */}
                <h3 className="absolute bottom-2 left-2 right-2 text-center font-serif text-xs font-semibold text-white sm:bottom-4 sm:left-4 sm:right-auto sm:pl-10 sm:text-lg">
                  {data.category}
                </h3>

              </div>
            ))
          ) : (
            <p className="col-span-full py-8 text-center text-sm text-[#82756B]">
              No categories available.
            </p>
          )}

        </div>
      </section>

      {/* Main content */}

      <section className='mt-4 flex w-full min-w-0 flex-col gap-5 px-3 sm:px-5 lg:ml-9 lg:w-auto lg:flex-row lg:gap-3'>

        <div className='hidden w-[15%] flex-col lg:flex'>

          <p className='flex items-center gap-2 text-xl font-medium font-black xl:text-2xl'>
            <Waypoints size={26}/> Refine Search
          </p>

          <p className='mt-5 text-lg font-bold xl:text-xl'>Categories</p>

          <div className='mt-3 space-y-1 text-xs cursor-pointer'>
            {
              CATEGORIES.map((item) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-center gap-3 text-sm font-semibold xl:text-lg"
                >
                  <input
                    type="checkbox"
                    checked={selectCategory === item}
                    className="h-5 w-5 cursor-pointer accent-[#E85B19]"
                    onChange={() => setSelectCategory(selectCategory === item ? "" : item)}
                  />
                  {item}
                </label>
              ))
            }

            <div className='mt-5 flex flex-col gap-1.5'>
              <p className='text-lg font-bold xl:text-xl'>Sort By</p>

              <div className='flex w-full items-center gap-2 text-sm font-medium xl:text-lg'>
                <input type='radio' name='Most Popular ' className="h-5 w-5 cursor-pointer accent-[#E85B19]" onClick={()=>setData(mostLiked)}/>
                <p>Most popular</p>
              </div>

              <div className='flex w-full items-center gap-2 text-sm font-medium xl:text-lg'>
                <input type='radio' name='Most Popular ' className="h-5 w-5 cursor-pointer accent-[#E85B19]" onClick={()=>setData(Latestdata)}/>
                <p>Latest</p>
              </div>

              <div className='flex w-full items-center gap-2 text-sm font-medium xl:text-lg'>
                <input type='radio' name='Most Popular ' className="h-5 w-5 cursor-pointer accent-[#E85B19]" onClick={()=>setData(oldArt)}/>
                <p>Oldest</p>
              </div>

            </div>

          </div>

        </div>

        <div className='flex w-full min-w-0 flex-col lg:w-[60%]'>

          <div className='flex items-center gap-2.5'>
            <p className='h-7 w-2.5 shrink-0 bg-[#E85B19]'/>
            <span className='text-lg font-bold sm:text-xl'>Featured Artwork</span>
          </div>

          <CategoryCard data={data} />

        </div>

        <div className='mt-3 flex w-full min-w-0 flex-col lg:w-[35%]'>

          <div className='relative'>
            <img
              src={shareCreativity}
              alt='shareCreativity'
              className="h-auto w-full rounded-xl object-cover"
            />

            <Link
              to='/dashboard/upload-artwork'
              className='absolute bottom-3 left-3 flex w-fit cursor-pointer items-center gap-1 rounded-xl bg-[#E85B19] px-3 py-2 text-xs text-white sm:bottom-18 sm:left-7 sm:px-7 sm:text-base'
            >
              <Upload /> Upload Artwork
            </Link>
          </div>

          <p className='m-3 flex items-center gap-2 text-xl font-bold font-serif sm:m-6 sm:text-2xl'>
            <ImPriceTags size={23}/> Trending Tags
          </p>

          <div className="flex flex-wrap gap-2">
            {TAG.map((item, index) => (
              <div
                key={index}
                className="cursor-pointer rounded-full border border-[#EEE1D4] bg-white px-2.5 py-1.5 text-xs font-medium text-[#74675D] transition hover:border-[#E85B19] hover:bg-[#F9E5D5] hover:text-[#E85B19] sm:px-3 sm:text-sm"
              >
                {item}
              </div>
            ))}
          </div>

        </div>

      </section>

      <div className="m-3 flex flex-col gap-4 sm:m-6 lg:m-10">

        <div className="flex items-center gap-3 font-bold font-serif text-xl sm:text-2xl lg:text-3xl">
          <p className="h-7 w-2.5 shrink-0 bg-[#E85B19] sm:h-8"/>
          Popular Artists
        </div>

        {/* artist Profile */}

        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5">

          {topArtists.slice(0, 5).map((data, index) => (
            <div
              className="flex min-w-0 flex-col items-center text-center"
              key={index}
            >
              <img
                src={data.image}
                alt={data?.artistName || "Artist"}
                className="h-14 w-14 rounded-full object-cover sm:h-16 sm:w-16 lg:h-20 lg:w-20"
              />

              <p className="mt-2 w-full  truncate text-xs font-bold sm:text-sm lg:text-base">
                {data?.artistName}
              </p>

              <p className="text-[10px] font-light text-gray-900 sm:text-xs lg:text-sm">
                {data.artworkCount} Artworks
              </p>
            </div>
          ))}

        </div>

      </div>

      {/* Footer */}
< Footer/>
    </div>
  )
}

export default ExplorePage
