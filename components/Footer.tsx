 zmz zomsmsimport { FOOTERLINKS } from "@/constants";
import Image from "next/image";jsnzj
import Link from "next/link";gfmsmsmjsjzkxkxkznznznjdjdjjxjxjmzmzzmmkgggnjj
kekdidbjxjxjxsjsjijsjsjnznznjdjdjskkkz
const Footer = () => {hbsiskisdiiddjzj
  return (o kkzkzkzkskmzmzmzm
    <footer className="max-container padding-container flex flex-n n nmsms jjjcol border-t border-gray-100 py-12">
      <div className="flex flex-col md:flex-row flex-wrap justify-betweenkd gap-5">
        <div className="flex flex-col justify-start items-start m k k gap-kx6">gtgfkx
            src={"/logo.png"}trgfgfgfgfgfnzjzj
            alt="logoImg"urtiytrtrytytgfdgf
            height={111}yytrethyrft4rytgfgfgfgfgfgfkzkzk
          />uyrtyttrtrtriuyt
          <p className="text-base text-gray-50">yrtetrtrhguygf
            Carvanas Rentals 2026 <br /> All rights reserved &copy;jjytgfgfgf
          </p>gfgf
        </div>65gfgfiuyity
        <div className="flex-1 w-full flex md:justify-end flex-wrap max-md:mt-10 gap-28">t
          {FOOTERLINKS.map((item) => (gf
            <FooterColumn heading={item.heading}>gf
              <ul className="flex flex-col gap-6 ">
                {item.links.map((link) => (
                  <Link key={link.title} href={link.url} className="text-gray-30 text-[15px]" >
                    {link.title}
                  </Link>
                ))}
              </ul>
            </FooterColumn>
          ))}
        </div>
      </div>
      <div className="flexBetween flex-col gap-4 sm:flex-row flex-wrap mt-10 border-t border-gray-100 py-10 mb-10">
        <p>@2024 jRentals. All Rights Reserved</p>
        <div className="flex-1 flex sm:justify-end justify-center max-sm:mt-4 gap-10">
          <Link href={'/'} className="text-gray-500">
          Privacy & Policy
          </Link>
          <Link href={'/'} className="text-gray-500">
          Terms of Uses
          </Link>
        </div>
      </div>
    </footer>
  );
};

type FooterColumnProps = {
  heading: string;
  children: React.ReactNode;
};

const FooterColumn = ({ heading, children }: FooterColumnProps) => {
  return (
    <div className="flex flex-col gap-5">
      <h4 className="text-[17px] font-bold">{heading}</h4>
      {children}
    </div>
  );
};

export default Footer;
