'use client'
import useAuthModal from '@/hooks/useAuthModal'
import { AppDispatch } from '@/redux/store'
import { useRouter } from 'next/navigation'
import React, { useEffect, useRef } from 'react'
import { BiArrowBack, BiSearch, BiSolidHome } from 'react-icons/bi'
import { GiBackwardTime } from 'react-icons/gi'
import { AiOutlineClose } from 'react-icons/ai'
import { useQuery } from 'react-query'
import axios from 'axios'
const mockSearches = ['Hair Oil', 'Skin Care', 'Face Care products']
const PopularSearches = ['Herbs Magic Ayurvedic Keshavriddhi Hair Oil', 'Haldi Chandan Pack', 'Herbs Magic Ayurvedic Keshavriddhi Hair Oil | Hair Fall Control and Hair Growth with Bringharaj & Hibiscus','Herb Testing Product2']
import { useDispatch, useSelector } from 'react-redux'
import { addSearchHistory, removeSearchHistory } from '@/redux/Features/searchHistory/searchHistorySlice'
import { addFeaturedItem } from '@/redux/Features/featuredItems/featuredItemSlice'
import toast from 'react-hot-toast'
import { twMerge } from 'tailwind-merge'
import { addToCart } from '@/redux/Features/cart/cartSlice'
import {  useQueryClient } from 'react-query';
import {  blogtype } from '@/types/types'

// Define more specific types if possible
interface ProductResult {
    _id: string;
    productName: string;
    productID: string;
    productDomain?: { name: string }; // Make domain optional if needed
}

interface BlogResult {
    _id: string;
    title: string;
    category: string;
}

const Page = () => {
    const queryClient = useQueryClient();
    const authModal = useAuthModal()
    const { user , isLoading:userLoading} = useSelector((state: any) => state.auth)
    const dispatch = useDispatch<AppDispatch>()
    const router = useRouter()
    const inputElement = useRef<HTMLInputElement | null>(null);
    const [searchType, setSearchType] = React.useState<'Recent' | 'Featured' | 'Popular'>('Recent')
    const [search, setSearch] = React.useState('');
    // Use the specific types
    const [filteredNames, setFilteredNames] = React.useState<ProductResult[]>([]);
    const [blogNames, setBlogNames] = React.useState<BlogResult[]>([]); // Renamed for clarity

    useEffect(() => {
        if (inputElement.current) {
            inputElement.current.focus()
        }
    }, []);

    const {
        data: productNames, // This holds ALL product names fetched initially
        isLoading: isLoadingProducts, // Renamed for clarity
        isFetching: isFetchingProducts, // Renamed for clarity
    } = useQuery<ProductResult[], Error>(
        ["productNames"],
        async () => {
            let res = await axios.get("/api/productNames/"); // Ensure leading slash if needed
            return res.data;
        },
    );

    const {
        data: searchHistory,
        // isLoading/isFetching for searchHistory if needed
    } = useQuery<ProductResult[], Error>( // Assuming searchHistory returns similar structure
        ["searchHistory", user], // Add user dependency if fetch depends on it
        async () => {
            if (!user) return []; // Return empty array if no user
            let res = await axios.get("/api/searchHistory/", { // Ensure leading slash if needed
                headers: {
                    Authorization: `Bearer ${user}`, // Make sure 'user' is the token string
                },
            });
            // Ensure data structure matches expected format
            return res.data?.searchHistory?.reverse()?.slice(-4) || [];
        }, {
            enabled: !!user, // Only run query if user exists
            refetchOnMount: true,
        }
    );

    const {
        data: featuredItem,
        // isLoading/isFetching for featuredItem if needed
    } = useQuery<ProductResult[], Error>( // Assuming featuredItem returns similar structure
        ["featuredItem", user], // Add user dependency
        async () => {
            if (!user) return [];
            let res = await axios.get("/api/featuredItem/", { // Ensure leading slash if needed
                headers: {
                    Authorization: `Bearer ${user}`, // Make sure 'user' is the token string
                },
            });
            return res.data || []; // Handle potential undefined data
        }, {
            enabled: !!user, // Only run query if user exists
            refetchOnMount: true,
        }
    );

    const {
        data: blog, // This holds ALL blogs fetched initially
        isLoading: isLoadingBlogs, // Renamed for clarity
        refetch: refetchBlogs, // Renamed for clarity
    } = useQuery<BlogResult[], Error>(
        ["blog"],
        async () => {
          let res = await axios.get(`/api/blogs/getAllBlogs`);
          return res.data?.allBlogs || []; // Handle potential undefined data
        }, {
            refetchOnMount: true,
        }
    );

    const handleRemoveSearch = async (productID: string) => {
        // You might need the specific search history item's _id for deletion
        // depending on your API endpoint logic. Assuming productID is sufficient here.
        try {
            // Example API call (adjust to your actual endpoint)
            // await axios.delete(`/api/searchHistory/${productID}`, {
            //     headers: { Authorization: `Bearer ${user}` }
            // });

            // If using Redux state for immediate UI update (optional):
            // dispatch(removeSearchHistory({ productID: productID }))

            toast.success('Removed from search history');
            queryClient.invalidateQueries("searchHistory"); // Refetch search history
        } catch (error) {
            console.error("Failed to remove search history:", error);
            toast.error("Could not remove item from history.");
        }
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchTerm = e.target.value;
        setSearch(searchTerm);

        const termLower = searchTerm.toLowerCase().replace(/ /g, '');

        // Filter Products
        if (productNames && productNames.length > 0) {
            const filteredProducts = productNames.filter(item =>
                searchTerm !== "" && (
                    (item.productDomain?.name?.toLowerCase().replace(/ /g, '').includes(termLower)) ||
                    (item.productName?.toLowerCase().replace(/ /g, '').includes(termLower))
                )
            );
            setFilteredNames(filteredProducts);
        } else {
            setFilteredNames([]); // Ensure it's empty if no productNames
        }

        // Filter Blogs
        if (blog && blog.length > 0) {
            const filteredBlogs = blog.filter(item =>
                searchTerm !== "" && (
                    (item.title?.toLowerCase().replace(/ /g, '').includes(termLower)) ||
                    (item.category?.toLowerCase().replace(/ /g, '').includes(termLower))
                )
            );
            setBlogNames(filteredBlogs);
        } else {
            setBlogNames([]); // Ensure it's empty if no blog data
        }
    };


    const handleaddSearchHistory = async (productID:string) => {
        if (!user) {
            // Optional: Prompt login or do nothing silently
            // toast('Please login to save search history');
            // authModal.onOpen();
            return;
        }
        try {
             // Assuming addSearchHistory dispatches an async thunk that makes the API call
            await dispatch(addSearchHistory({ productID: productID }));
            // No toast here usually, as it's a background action
            // Invalidate cache to potentially update "Recent" searches if the user stays on the page
            // queryClient.invalidateQueries("searchHistory"); // maybe not needed if recent section updates via its own fetch
        } catch (error) {
            console.error("Failed to add search history:", error);
            // Optionally show an error toast
        }
    }

    // --- Derive loading and no results states ---
    const isAnyLoading = isLoadingProducts || isLoadingBlogs; // Add others if relevant
    const hasSearchResults = filteredNames.length > 0 || blogNames.length > 0;
    const showNoResultsMessage = search !== '' && !isAnyLoading && !hasSearchResults;
    // ---

    return (
        // Search Page
        <div className='flex flex-col'>

            {/* Search Input div */}
            <div className='flex px-[18px] gap-2 justify-between pb-[4px] items-center sticky top-0 bg-white z-10 pt-2 shadow-sm'> {/* Added sticky, bg, z-index, padding, shadow */}
                {/* Optional: Back button */}
                 <BiArrowBack size={25} className='text-primary cursor-pointer flex-shrink-0' onClick={() => router.back()} />

                <div className='p-1 flex border-[1px] rounded-xl border-[#24423acc] w-full h-[46px]' > {/* Changed to w-full */}
                    {/* SearchIcon */}
                    <div className='h-full w-[46px] flex justify-center items-center flex-shrink-0'>
                        <BiSearch color='#24423A' size={25} />
                    </div>
                    {/* Search bar */}
                    <div className='flex align-center items-center bg-[#F9FFF0] w-full rounded-full flex-grow '> {/* Changed to w-full */}
                        <input
                            id='search-input'
                            value={search}
                            onChange={handleSearch}
                            type="search" // Use type="search"
                            ref={inputElement}
                            placeholder='Type here to search...'
                            className='outline-none bg-[#F9FFF0] w-full text-slate-600 tracking-[0.8px] px-2' // Added px-2
                        />
                    </div>
                     {/* Clear Icon inside input (optional) */}
                    {search && (
                        <button
                            onClick={() => {
                                setSearch('');
                                setFilteredNames([]);
                                setBlogNames([]); // Clear blogs too
                                inputElement.current?.focus();
                            }}
                            className='h-full w-[46px] flex justify-center items-center flex-shrink-0 text-gray-500 hover:text-gray-700'
                            aria-label="Clear search"
                        >
                            <AiOutlineClose size={20} />
                        </button>
                    )}
                </div>

                {/* Original Clear button (can be removed if using the icon above) */}
                {/* <button
                    className='text-[#24423A] px-1 font-medium tracking-[1.6px] underline cursor-pointer flex-shrink-0'
                    onClick={() => {
                        setSearch('')
                        setFilteredNames([])
                        setBlogNames([]) // Clear blogs too
                        if (inputElement.current) {
                            inputElement.current.focus()
                        }
                    }}>clear</button> */}
            </div>

             {/* --- Loading Indicator --- */}
             {isAnyLoading && search !== '' && (
                 <div className='text-center py-10 text-gray-500'>Searching...</div>
             )}


            {/* --- CORRECTED "No Results Found" Message --- */}
            {showNoResultsMessage && (
                <div className='mx-6 my-4 text-center py-10'>
                     <p className="text-xl text-gray-700">No results found for "{search}".</p>
                     <p className="text-gray-500 mt-2">Try checking your spelling or using different keywords.</p>
                </div>
            )}

            {/* --- Filtered Results Section --- */}
            {/* Only show this section if there are results */}
            {hasSearchResults && (
                <div className='flex flex-col my-5 gap-0'> {/* Removed gap-4, added gap-0 */}
                    {/* Product Results */}
                    {filteredNames.map((name, index: number) => (
                        <div
                            className='flex flex-col cursor-pointer hover:bg-gray-50'
                            onClick={() => {
                                router.push(`/${name.productID}`);
                                handleaddSearchHistory(name.productID); // Pass productID
                            }}
                            key={`product-${name._id || index}`} // Use a stable key
                        >
                             {/* Removed productID display, adjust styling */}
                            <div className='mx-7 py-3 text-[18px]'>{name.productName}</div>
                            <hr className='w-full h-[0.5px] bg-gray-200' /> {/* Adjusted color */}
                        </div>
                    ))}
                    {/* Blog Results */}
                     {blogNames.map((name, index: number) => (
                        <div
                            className='flex flex-col cursor-pointer hover:bg-gray-50'
                            onClick={() => { router.push(`/blogs/${name._id}`) }}
                            key={`blog-${name._id || index}`} // Use a stable key
                        >
                             {/* Added "BLOG:" prefix, adjust styling */}
                            <div className='mx-7 py-3 text-[18px]'><span className='font-semibold text-primary'>BLOG:</span> {name.title}</div>
                            <hr className='w-full h-[0.5px] bg-gray-200' /> {/* Adjusted color */}
                        </div>
                    ))}
                </div>
            )}


            {/* --- Search Type Tabs (Only show if NO active search results) --- */}
             {!hasSearchResults && search === '' && ( // Show tabs only when search is empty AND no results are displayed
                 <>
                    <div className='flex justify-around items-center pt-[20px] pb-[15px] text-[18px] leading-normal'>
                        <div className={twMerge('cursor-pointer pb-1', searchType === 'Recent' ? 'font-bold border-b-2 border-primary text-primary' : 'font-extralight hover:font-normal text-gray-600')} onClick={() => setSearchType('Recent')}>Recent</div>
                        <div className={twMerge('cursor-pointer pb-1', searchType === 'Popular' ? 'font-bold border-b-2 border-primary text-primary' : 'font-extralight hover:font-normal text-gray-600')} onClick={() => setSearchType('Popular')}>Popular</div>
                        <div className={twMerge('cursor-pointer pb-1', searchType === 'Featured' ? 'font-bold border-b-2 border-primary text-primary' : 'font-extralight hover:font-normal text-gray-600')} onClick={() => setSearchType('Featured')}>Featured</div>
                    </div>
                    <hr className='w-full h-[0.5px] bg-gray-300 text-gray-300' />

                    {/* Search Type Data */}
                    <div className='pt-[20px] pb-[40px]'> {/* Added padding bottom */}
                         {/* Loading/Empty States for Tabs */}
                         {searchType === 'Recent' && (!searchHistory || searchHistory.length === 0) && <div className='text-center text-gray-500 py-5'>No recent searches.</div>}
                         {searchType === 'Popular' && (!PopularSearches || PopularSearches.length === 0) && <div className='text-center text-gray-500 py-5'>No popular searches available.</div>}
                         {searchType === 'Featured' && (!featuredItem || featuredItem.length === 0) && <div className='text-center text-gray-500 py-5'>No featured items available.</div>}

                        {searchType === 'Recent' && searchHistory && searchHistory.length > 0 && (
                            <>
                                <div className='pl-[32px] font-bold text-[20px] text-[#24423A] mb-4'>Previous Searches</div>
                                <div className='flex flex-col gap-[5px]'> {/* Reduced gap */}
                                    {searchHistory.map((item, index) => (
                                        <div key={`recent-${item.productID || index}`}>
                                            <div className='flex items-center px-[25px] py-2 hover:bg-gray-50'> {/* Added py, hover */}
                                                <GiBackwardTime size={20} className='text-gray-500 flex-shrink-0'/>
                                                <div className='ml-[25px] text-[16px] cursor-pointer line-clamp-1 flex-grow' onClick={() => {router.push(`/${item.productID}`) }}>{item.productName}</div> {/* Reduced size, adjusted margin, line-clamp */}
                                                <AiOutlineClose size={20} className='ml-auto cursor-pointer text-gray-400 hover:text-red-500 flex-shrink-0' onClick={(e) => { e.stopPropagation(); handleRemoveSearch(item.productID); }}/> {/* Added stopPropagation */}
                                            </div>
                                            <hr className='ml-[70px] h-[0.5px] bg-gray-200' /> {/* Indented hr */}
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                         {searchType === 'Popular' && PopularSearches && PopularSearches.length > 0 && (
                            <>
                                <div className='pl-[32px] font-bold text-[20px] text-[#24423A] mb-4'>Popular Searches</div>
                                <div className='flex flex-col gap-[5px]'>
                                    {PopularSearches.map((item, index) => (
                                        <div key={`popular-${index}`}>
                                            {/* Assuming popular searches are just strings for now */}
                                            {/* If they become products, adjust like 'Recent' */}
                                            <div className='flex items-center px-[25px] py-2 hover:bg-gray-50'>
                                                 {/* Using BiSearch as placeholder icon */}
                                                 <BiSearch size={20} className='text-gray-500 flex-shrink-0'/>
                                                 {/* Make clickable if it should lead somewhere */}
                                                <div className='ml-[25px] text-[16px] line-clamp-1 flex-grow'>{item}</div>
                                                {/* Removed close button for popular searches */}
                                            </div>
                                             <hr className='ml-[70px] h-[0.5px] bg-gray-200' />
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                        {searchType === 'Featured' && featuredItem && featuredItem.length > 0 && (
                            <>
                                <div className='pl-[32px] font-bold text-[20px] text-[#24423A] mb-4'>Featured Items</div>
                                <div className='flex flex-col gap-[5px]'>
                                    {featuredItem.map((item, index) => (
                                        <div key={`featured-${item.productID || index}`}>
                                            <div className='flex items-center px-[25px] py-2 hover:bg-gray-50'>
                                                <GiBackwardTime size={20} className='text-gray-500 flex-shrink-0'/> {/* Or a different icon like Star */}
                                                <div className='ml-[25px] text-[16px] cursor-pointer line-clamp-1 flex-grow' onClick={() => {router.push(`/${item.productID}`) }}>{item.productName}</div>
                                                 {/* Removed close button for featured items */}
                                            </div>
                                             <hr className='ml-[70px] h-[0.5px] bg-gray-200' />
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </>
             )} {/* End of conditional rendering for tabs */}


        </div>
    )
}

export default Page