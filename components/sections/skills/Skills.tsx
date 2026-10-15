import { SheetHeading } from "@/components/blueprint/SheetHeading";
import { TechIcon } from "@/components/icons/TechIcon";
import { skillCategories } from "@/data/skills";
import { tech } from "@/data/tech";
import { SkillsSchematic, type SchematicModule } from "./SkillsSchematic";

export function Skills() {
  // Icons are rendered here on the server and passed down as markup, so the
  // brand-icon paths never ship to the browser as JavaScript.
  const modules: SchematicModule[] = skillCategories.map((category, categoryIndex) => {
    const code = `U${categoryIndex + 1}`;
    return {
      id: category.id,
      code,
      label: category.label,
      short: category.short,
      description: category.description,
      chips: category.skills.map((key, index) => ({
        key: `${category.id}-${key}`,
        name: tech[key].name,
        color: tech[key].color,
        designator: `${code}.${index + 1}`,
        icon: <TechIcon id={key} className="size-5" />,
      })),
    };
  });

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      tabIndex={-1}
      className="relative border-t border-wire py-24 md:py-32"
    >
      <div className="shell">
        <SheetHeading
          id="skills"
          title="A toolkit, *still growing.*"
          aside={`${modules.length} modules`}
          intro="Technologies I’ve worked with across coursework and personal projects. No skill bars or made-up percentages — just the parts I actually use."
        />
        <SkillsSchematic modules={modules} />
      </div>
    </section>
  );
}
