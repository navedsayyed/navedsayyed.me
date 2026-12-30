import ShellWrapper from "@/components/layouts/shell-wrapper";
import ProjectGroupTabs from "@/components/main/project-group-tabs";
import {
  ExpandableSection,
  ExpandableSectionDescription,
  ExpandableSectionHeader,
  ExpandableSectionList,
  ExpandableSectionTitle,
} from "@/components/ui/extended/expandable-section";
import { getProjectsByCategory, PROJECT_GROUPS } from "@/lib/project-utils";

const DeveloperProjects = () => {
  const groups = PROJECT_GROUPS.map((group) => ({
    ...group,
    projects: getProjectsByCategory(group.category),
  })).filter((group) => group.projects.length > 0);

  return (
    <ShellWrapper wide>
      <ExpandableSection className="px-2 py-10">
        <ExpandableSectionHeader className="mb-5 space-y-1">
          <ExpandableSectionTitle>Work</ExpandableSectionTitle>
          <ExpandableSectionDescription>
            Things I designed, built and put in front of users.
          </ExpandableSectionDescription>
        </ExpandableSectionHeader>

        <ExpandableSectionList className="space-y-0">
          <ProjectGroupTabs groups={groups} />
        </ExpandableSectionList>
      </ExpandableSection>
    </ShellWrapper>
  );
};

export default DeveloperProjects;
