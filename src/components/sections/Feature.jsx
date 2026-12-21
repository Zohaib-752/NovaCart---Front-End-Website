import React from "react";
import features from "@/data/Feature";
import * as Icons from "lucide-react";

function Feature() {
  const featureList = features.map((feature) => {
    const Icon = Icons[feature.icon];
    return (
      <div
        key={feature.id}
        className="flex flex-col gap-3 mx-auto items-center lg:items-start"
      >
        <div className="shrink-0 bg-[#F5F5F5] p-3 w-fit rounded-full">
          {Icon && <Icon size={24} strokeWidth={1.8} />}
        </div>

        <div className="text-center lg:text-start ">
          <h1 className="font-semibold text-sm lg:text-lg mb-1">
            {feature.title}
          </h1>

          <p className="description text-xs lg:text-base">
            {feature.description}
          </p>
        </div>
      </div>
    );
  });

  return (
    <main>
      <section className="container mt-42">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-y-16 lg:gap-y-0 ">
          {featureList}
        </div>
      </section>
    </main>
  );
}

export default Feature;
