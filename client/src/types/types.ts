import Ingredients from "@/app/(site)/components/Ingredients";

export interface bestSellerType {
  productName: string;
  productDomain: {
    name: string;
  };
  productID: string;
  mrpPrice: number;
  gst: number;
  sellingPrice: number;
  offerPrice: number;
  productCount: number;
  image: {
    imageData: string;
  };
  _id: string;
  review: number;
}

export interface relatedProductType {
  productName: string;
  productDomain: {
    name: string;
  };
  productID: string;
  mrpPrice: number;
  gst: number;
  sellingPrice: number;
  offerPrice: number;
  productCount: number;
  image: {
    imageData: string;
  };
  _id: string;
  review: number;
}

export interface newArrivalProduct {
  productName: string;
  productID: string;
  mrpPrice: number;
  gst: number;
  sellingPrice: number;
  offerPrice: number;
  image: {
    imageData: string;
  };
  genderTarget: string;
  productDomain: {
    name: string;
  };
  productCount?: number;
  rating?: number;
  _id: string;
  review: number;
}
export interface WishListItemtype {
  productName: string;
  productID: string;
  image: {
    imageData: string;
  };
  _id: string;
  averageReview: number;
  sellingPrice: number;
}

export interface CategoryItemtype {
  productName: string;
  productID: string;
  image: {
    imageData: string;
  };
  _id: string;
  productDomain?: {
    name: string;
  };
  gst: number;
  sellingPrice: number;
  offerPrice: number;
  genderTarget: string;
  mrpPrice: number;
}

export interface CartItem {
  productId: string;
  cartQuantity: number;
}

export interface OrderItemtype {
  productName: string;
  productId: string;
  image: {
    imageData: string;
  };
  _id: string;
  mrpPrice: number;
  gst: number;
  sellingPrice: number;
  offerPrice: number;
  cartQuantity: number;
  averageReview: number;
}

export interface Addresstype {
  _id?: string;
  Name: string;
  Phone: string;
  Pincode: string;
  Landmark: string;
  Address: string;
  Locality: string;
  City?: string; 
  State?: string; 
  AddrType: "Home" | "Work";
  defaultAddress?: boolean;
  __v?: number;
}

export interface BackendAddress {
  _id?: string;
  flat: string;
  street: string;
  pincode: string;
  fullName: string;
  contact: string;
  email?: string;
  addressType: 'Home' | 'Work';
  defaultAddress?: boolean;
  __v?: number;
}

export interface Producttype {
  count: string;
  _id: string;
  productID: string;
  productName: string;
  image: {
		_id: string
		imageId: string
		productName: string
		imageData: string[]
	}[] // Define image as an array of objects
  productType: {
    name: string;
    initials: string;
    _id: string;
  };
  productDomain: {
    name: string;
    initials: string;
    _id: string;
  };
  sellingPrice: number;
  offerPrice: number;
  mrpPrice: number;
  gst: number;
  gstCode: number;
  skinType: string;
  productBenefits: string;
  materialTypeFree: string[];
  specialIngredients: string;
  description: string;
  directions: string;
  genderTarget: string;
  customerAgeGroup: string;
  recommendedUses: string;
  specialFeatures: string;
  approvedBy: string;
  recyclable: boolean;
  status: boolean;
  trendingNow: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  reviews: string;
  review: {
    averageReview: number;
    numberOfReviews: number;
  };
  category: string[];
  ingredients: string[];
  productIngredients: string[];
}

export interface Reviewtype {
  headline: string;
  image: string[];
  review: string;
  stars: number;
  user_id: string;
  user_name: string;
  user_phone: string;
  _id: string;
}

export interface ReviewProductType {
  image: {
    imageData: string[];
  };
  review: {
    averageReview: number;
    numberOfReviews: number;
  };
}

export interface UserDatatype {
  firstName: string;
  lastName: string;
  phone: number;
  email: string;
  gender?: string;
  profilePhoto: {
    profilePicData: string;
  };
}

export interface Ordertype {
  _id: string;
  orderId: string;
  deliveryId: string;
  customerId: string;
  paymentMode: string;
  paymentAgent: string;
  orderStatus: string;
  trackingUrl: string;
  deliveryDate: string;
  deliveryAddress: {
    Name: string;
    Phone: string;
    Pincode: number;
    Landmark: string;
    Locality: string;
    Address: string;
    State: string;
    AlternatePhone: string;
    City: string;
    Type: string;
  };
  orderDetails: {
    product: {
      image: {
        imageData: string[];
      };
      _id: string;
      productName: string;
      productId: string;
      gstCode: string;
    };
    productQuantity: number;
    price: number;
    finalPrice: number;
    _id: string;
  }[][];
  totalPrice: number;
  couponId: string;
  couponDiscount: number;
  creditPoints: number;
  taxes: number;
  finalTotalPrice: string;
  COD: boolean;
  paymentDate: string;
  orderDate: string;
  deliveryAgent: string;
}

export interface SavedBlogType {
  _id: string;
  title: string;
  banner: string;
  date: string;
}
export interface exploreProducttype {
  productName: string;
  productID: string;
  mrpPrice: number;
  gst: number;
  sellingPrice: number;
  offerPrice: number;
  image: {
    imageData: string;
  };
  genderTarget: string;
  productDomain: {
    name: string;
  };
  rating?: number;
  _id: string;
  newArrival: boolean;
  bestSeller: boolean;
  review: number;
}

export interface blogtype {
  category: string;
  banner: string;
  title: string;
  content: string;
  date: Date;
  // img:string,
  _id: string;
  comments: {
    comment: string;
    blogPost: {};
    commentor: {
      firstName: string;
      lastName: string;
      email: string;
    };
  }[];

  ingredients: string[];
  keywords: string;

  author: string;
  views: number;
}
export interface adminProducttype {
  productName: string;
  productID: string;
  mrpPrice: number;
  image: {
    imageData: string;
  };
  genderTarget: string;
  productDomain: {
    name: string;
  };
  productType: {
    name: string;
  };
  rating?: number;
  _id?: string;
  newArrival: boolean;
  bestSeller: boolean;
  count?: {
    count: number;
  };
}

export interface ProductTypetype {
  _id: string;
  name: string;
  typeId: number;
  status: string;
}
export interface ProductDomaintype {
  _id: string;
  domainId: number;
  name: string;
  initials: string;
  status: string;
}

export type ProductFormValues = {
  productName: string;
  productType: string;
  productDomain: string;
  mrpPrice: string;
  gst: string;
  gstCode: string;
  sellingPrice: string;
  offerPrice: string;
  skinType: string;
  productBenefits: string;
  specialIngredients: string;
  materialTypeFree: string[];
  ingredients: string[];
  genderTarget: string;
  directions: string;
  description: string;
  customerAgeGroup: string;
  recommendedUses: string;
  specialFeatures: string;
  approvedBy: string;
  recyclable: boolean;
  status: boolean;
  trendingNow: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  category: string[];
  keywords: string;
};

export type CouponFormValues = {
  couponTitle: string;
  schedule: {
    startDate: string;
    endDate: string;
  };
  targateAgeGroup: string[];
  discountData: {
    moneyOff: boolean;
    percentageOff: boolean;
    discount: number;
  };
  setBudget: Number;
  couponStatus: boolean;
};

export type BlogItemType = {
  _id: string;
  title: string;
  content: string;
  author: string;
  keywords: string;
  banner: string;
  date: Date;
};

export type FeedbackItemType = {
  _id: string;
  user: {
    name: string;
    id: string;
  };
  email: string;
  name: string;
  body: string;
  stars: number;
};

export type CouponType = {
  _id: string;
  couponTitle: string;
  schedule: {
    startDate: Date;
    endDate: Date;
  };
  bannerImage: string;
  applicableProducts: [
    {
      productName: string;
      productID: string;
      image: {
        imageData: string;
      };
      _id: string;
      mrpPrice: number;
      gst: number;
      sellingPrice: number;
      offerPrice: number;
      cartQuantity: number;
      averageReview: number;
    }
  ];
  targateAgeGroup: string[];
  discountData: {
    moneyOff: boolean;
    percentageOff: boolean;
    discount: number;
  };
  setBudget: number;
  couponStatus: boolean;
};

export interface featuredItemtype {
  productName: string;
  productID: string;
  mrpPrice: number;
  image: {
    imageData: string;
  };
  genderTarget: string;
  productDomain: {
    name: string;
  };
  productType: {
    name: string;
  };
  rating?: number;
  _id: string;
  newArrival: boolean;
  bestSeller: boolean;
  count: {
    count: number;
  };
  featuredItem: boolean;
}

export interface CategoryType {
  _id: string;
  name: string;
  initials: string;
}

export interface IngredientType {
  _id: string;
  name: string;
  description: string;
  image: string;
}

export interface FAQItemType {
  productName: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface ReviewItemType {
  productName: string;
  productReviews: {
    user_name: string;
    stars: number;
    headline: string;
    review: string;
  }[];
}

export interface customerReviewType {
  name: string;
  heading: string;
  description: string;
  review: number;
  banner: string;
  _id: string;
}

export interface statementType {
  name: string;
}

export interface userReviewType {
  _id: string;
  productName: string;
  reviews: {
    headline: string;
    review: string;
    stars: number;
    user_id: string;
    user_name: string;
  }[];
}

export interface reviewType {
  headline: string;
  review: string;
  stars: number;
  user_id: string;
  user_name: string;
}

export interface aboutUsType {
  avgReview: number;
  allaboutUs: {
    name: string;
    heading: string;
    description: string;
    review: number;
    banner: string;
  }[];
}

export interface blogVisit {
  Date: string;
  Time: string;
  BlogID: string;
  VisitDetails: string;
}


export interface Offer {
  _id: string;
  couponTitle: string;
  couponID: string;
  couponStatus: string;
}

export interface CouponAnalyticsData {
  _id: string;
  offer: Offer;
  couponsAppliedCount: number;
  couponsInSuccessfulPurchasesCount: number;
  createdAt: string;
  updatedAt: string;
}
