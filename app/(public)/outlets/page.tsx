import AllBlogsHeader from "@/components/features/blog-section/all-blogs-header";
import OutLetBlogCard from "@/components/features/out-lets/out-let-blog-card";
import { outlets } from "@/public/sample-data/landing-page-data";
import React from "react";

const OutletsHomePage = () => {
  return (
    <div className="py-10">
      <AllBlogsHeader
        title={`Outlets`}
        description={`Visit your nearest outlet and enjoy the taste of warmth, freshly from our oven.`}
        imageSrc={`/images/our-menu/menu-hero-banner.svg`}
      />
      {/* outlet 1 ui */}
      <div className="max-w-[1320px] mx-auto px-2 py-5">
        <h3 className="text-center mb-3 font-bold font-comfortaa text-lg">
          Outlets 1
        </h3>
        <div className="grid lg:grid-cols-3 gap-0 mb-0">
          <OutLetBlogCard
            {...outlets[0]}
            type="image"
            span={1}
            hoverColor="#0f0101"
          />
          <OutLetBlogCard {...outlets[0]} type="text" span={1} />
          <OutLetBlogCard {...outlets[1]} type="image" span={1} />
        </div>
        <div className="grid lg:grid-cols-3 gap-0 mb-0">
          <OutLetBlogCard {...outlets[1]} type="text" span={1} />
          <OutLetBlogCard {...outlets[2]} type="image" span={1} />
          <OutLetBlogCard {...outlets[2]} type="text" span={1} />
        </div>
      </div>

      {/* outlet 2 ui */}
      <div className="max-w-[1320px] mx-auto px-2 py-5">
        <h3 className="text-center mb-3 font-bold font-comfortaa text-lg">
          Outlets 2
        </h3>
        <div className="grid lg:grid-cols-2 gap-0 mb-0">
          <OutLetBlogCard {...outlets[0]} type="text" span={1} />
          <OutLetBlogCard {...outlets[0]} type="image" span={1} />
        </div>
        <div className="grid lg:grid-cols-2 gap-0 mb-0">
          <OutLetBlogCard {...outlets[1]} type="image" span={1} />
          <OutLetBlogCard {...outlets[1]} type="text" span={1} />
        </div>
        <div className="grid lg:grid-cols-2 gap-0 mb-0">
          <OutLetBlogCard {...outlets[2]} type="text" span={1} />
          <OutLetBlogCard {...outlets[2]} type="image" span={1} />
        </div>
      </div>
    </div>
  );
};

export default OutletsHomePage;
