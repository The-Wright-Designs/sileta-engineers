import classNames from "classnames";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  items: { title: string; content: React.ReactNode }[];
  name?: string;
  cssClasses?: string;
}

const Accordion = ({ items, name, cssClasses }: AccordionProps) => {
  return (
    <div className={classNames(cssClasses)}>
      {items.map(({ title, content }, index) => (
        <details
          key={title}
          name={name}
          open={index === 0}
          className="group border-teal border-b-2 py-5"
        >
          <summary className="flex items-center gap-[10px] list-none desktop:hover:cursor-pointer [&::-webkit-details-marker]:hidden">
            <span className="border-teal flex size-[46px] shrink-0 items-center justify-center rounded-full border-2 font-semibold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="flex-1 text-[16px] font-normal">{title}</h3>
            <ChevronDown
              size={16}
              color="#0b1528"
              className="shrink-0 transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <div className="pt-5">{content}</div>
        </details>
      ))}
    </div>
  );
};

export default Accordion;
