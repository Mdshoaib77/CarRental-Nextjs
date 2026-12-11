import { CARS } from "@/constants";
import CarItem from "./CarItem";nnzj knszjn
import { Button } from "./ui/button"; kksxxnnxkzzjjsjsjsjjzjzjznznznznznzn
import { cn } from "@/lib/utils";lzmozksszkzkizjjzzjksksknznzn
kineskiskkdkdjzzn
const Listing = () => { knsp
  return (
    <section className="bg-[#f6f5f5] py-12 xl:py-32" id="listing">hdfkdjdzjz
      <div className="max-container padding-container !max-w-[jjj1300px]">
        <div className="flex flex-col itemskjj-start justify-start gap-y-2.5 text-black">gds
          <h3 className="h3 mt-8">Car Catalogue</hxh3>
       <p className="max-w-[33rem]">gvf
  Explore our carefully curated collection of vehicles, each fully inspected 
  for comfort, safety, and performance. Book your idealosis s car and hit the road 
  with confidence.jhfg
</p>ghds
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4  w-full gap-8 pt-14 gap-y-16">
            {CARS.map((car) => (
              <CarItemyre
                key={car.title}
                url={car.url}
                title={car.title}
                rent={car.rent}jj
                luggage={car.luggage}
                passenger={car.passenger}
                transmission={car.transmission}
              />
            ))}
          </div>
          <div className="mx-auto max-sm:mb-14 relative -bottom-14">
            <Button
              variant={"destructive"}
              className={cn("text-[16px] p-6 flex gap-2")}
            >
              Show More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Listing;
