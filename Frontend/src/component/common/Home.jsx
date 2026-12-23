import React, { useEffect ,useState} from 'react'
import hero from "../../assets/hero.png"
import { Link } from 'react-router-dom'
import { getLatestData } from '../../services/opertions/ArtWork'
import LatestdataCard from '../pages/LatestdataCard'
import {ArrowRight,Sparkles } from "lucide-react"
import {useDispatch, useSelector} from "react-redux"
//import Footer from '../pages/Footer'
import Footer from '../pages/Footer'
import { setLatestdata } from '../../Slices/slice/arworkSlice'

const Home = () => {
const dispatch= useDispatch();
const [latestData, setLatestData]= useState([]);
const [pageSize, setPageSize]= useState(20);
const [visibleCount, setVisibleCount]= useState(20);




 useEffect(() => {
  const fetchLatestArt = async () => {
    const data = await dispatch(getLatestData());

    console.log("LATEST ARTWORKS:", data);

    setLatestData(data);
    dispatch(setLatestdata(data));
  };

  fetchLatestArt();
}, [dispatch]);

//console.log("jhk",latestData )

useEffect(()=>{
  const updatePageSize=()=>{
    const isMoblie= window.matchMedia("(max-width:767px)").matches
const newPageSize= isMoblie ? 10:20;
setPageSize(newPageSize)
setVisibleCount(newPageSize);
  };
  updatePageSize();

},[]);

//shot next batch
const handleViewMore=()=>{
  setVisibleCount((prev)=>prev+pageSize)
};

const visibleArtworks= latestData.slice(0,visibleCount);

  return (
    <div className='w-full px-3 py-4 sm:px-5 lg:px-8'>

<div className='relative mx-auto flex min-h-[520px] max-w-[1700px] items-center overflow-hidden rounded-[28px] border border-[#eee4d8] bg-[#FCF8F1] shadow-[0_4px_18px_rgba(65,43,24,0.07)] sm:min-h-[450px]'>

<div className='flex-col items-center justify-between ml-3'>
    <h1 className='text-5xl  font-serif text-[#211C1A]'>Discover Create.</h1>
    <h1 className='text-5xl block text-[#C84618] font-medium'>Be Insired.</h1>

<p className='max-w-[440px] p-1.5 text-[15px] leading-6 text-[#39332F] font-semibold'>Explore stunning artwork,connect with artists, and bring creativity to life.</p>
    <Link to='/explore' className='flex gap-2 px-4 py-3 bg-[#C84618] w-38 rounded-full text-white font-semibold m-4 cursor-pointer '>Explore Art <span><ArrowRight /></span></Link>
</div>



 {/* Background illustration */}
<div className='inset-y-0 right-0 w-full absolute'>
<img src={hero} alt='Artist creating a beautiful painting' className='h-full object-cover object-center ml-auto'/>

</div>


</div>

<div className='relative mx-auto max-w-7xl mt-5'>

<div className='flex flex-col mb-7 justify-between'>

<div>
<span className='px-3 py-2 inline-flex gap-2 rounded-full  bg-[#FCE7D5] px-5 py-3 text-sm font-semibold text-[#C84618] text-lg'><Sparkles size={16}/>Fresh Uploads</span>

<h1 className='mt-3 text-[#211C1A] text-4xl font-serif font-medium'>Latest <span className='text-[#C84618]'>Artworks</span> </h1>
<p className='mt-3 text-sm text-black sm:text-base font-normal'>Discover the newest creations from our talented artist.</p>
<div className="mt-5 h-1 w-16 rounded-full bg-[#E85B19]" />
</div>
</div>


</div>

{
  latestData.length >0 ? (<div>
     {/* Artwork Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {visibleArtworks.map((data) => (
          <div key={data._id}>
            <LatestdataCard data={data} />
          </div>
        ))}

      </div>

      {/* View More Button */}
      {visibleCount < latestData.length && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={handleViewMore}
            className="rounded-full bg-[#F36B16] px-8 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#C84618] hover:shadow-lg"
          >
            View More Artworks
          </button>
        </div>
      )}


    
     </div>):(
  
  <div className="rounded-2xl border border-dashed border-[#E8C9B5] bg-white/70 px-5 py-16 text-center">
              <Sparkles className="mx-auto text-[#F36B16]" size={34} />
              <h3 className="mt-4 font-serif text-2xl font-bold text-[#29231F]">
                No artworks yet
              </h3>
              <p className="mt-2 text-sm text-[#82756B]">
                Be the first to share your creativity!
              </p>
            </div>)
}

<Footer/>


    </div>
  )
}

export default Home
