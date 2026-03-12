import React, { useState } from 'react';
import {
  makeStyles,
  tokens,
  TabList,
  Tab,
  mergeClasses,
} from '@fluentui/react-components';
import {
  ArrowRight24Regular,
  Open16Regular,
} from '@fluentui/react-icons';
import { AzureGlobalHeader } from '@azure-fluent-storybook/components';

// ─── Types ──────────────────────────────────────────────────────
interface ServiceItem {
  name: string;
  icon: string;
  href: string;
}

interface ResourceItem {
  name: string;
  type: string;
  typeIcon: string;
  lastViewed: string;
}

interface NavItem {
  name: string;
  icon: string;
}

interface ToolItem {
  name: string;
  icon: string;
  description: string;
  external?: boolean;
}

interface UsefulLink {
  label: string;
  external?: boolean;
}

// ─── Data ───────────────────────────────────────────────────────
const azureServices: ServiceItem[] = [
  { name: 'Create a resource', icon: '/azure-icons/create-a-resource.svg', href: '#create/hub' },
  { name: 'Microsoft Entra ID', icon: '/azure-icons/entraid.svg', href: '#entra' },
  { name: 'Resource groups', icon: '/azure-icons/resource-groups.svg', href: '#resource-groups' },
  { name: 'All resources', icon: '/azure-icons/all-resources.svg', href: '#all-resources' },
  { name: 'Function App', icon: '/azure-icons/function-app.svg', href: '#function-app' },
  { name: 'Subscriptions', icon: '/azure-icons/subscriptions.svg', href: '#subscriptions' },
  { name: 'Load balancers', icon: '/azure-icons/load-balancers.svg', href: '#load-balancers' },
  { name: 'Monitor', icon: '/azure-icons/monitor.svg', href: '#monitor' },
  { name: 'App Services', icon: '/azure-icons/apps.svg', href: '#app-services' },
];

const recentResources: ResourceItem[] = [
  { name: 'AzureBuilderHub', type: 'Static Web App', typeIcon: '/azure-icons/apps.svg', lastViewed: '2 hours ago' },
  { name: 'coherence-preview-rg', type: 'Resource group', typeIcon: '/azure-icons/resource-groups.svg', lastViewed: 'a day ago' },
  { name: 'coherence-preview', type: 'Static Web App', typeIcon: '/azure-icons/apps.svg', lastViewed: '3 days ago' },
  { name: 'PXT Staging Cloud', type: 'Subscription', typeIcon: '/azure-icons/subscriptions.svg', lastViewed: '5 days ago' },
  { name: 'Service 360 Test', type: 'Subscription', typeIcon: '/azure-icons/subscriptions.svg', lastViewed: '7 days ago' },
];

const favoriteResources: ResourceItem[] = [
  { name: 'AzureBuilderHub', type: 'Static Web App', typeIcon: '/azure-icons/apps.svg', lastViewed: '2 hours ago' },
];

const navigateItems: NavItem[] = [
  { name: 'Subscriptions', icon: '/azure-icons/subscriptions.svg' },
  { name: 'Resource groups', icon: '/azure-icons/resource-groups.svg' },
  { name: 'All resources', icon: '/azure-icons/all-resources.svg' },
  { name: 'Dashboard', icon: '/azure-icons/dashboard.svg' },
];

const toolItems: ToolItem[] = [
  { name: 'Microsoft Learn', icon: '/azure-icons/learn.svg', description: 'Learn Azure with free online training from Microsoft', external: true },
  { name: 'Azure Monitor', icon: '/azure-icons/monitor.svg', description: 'Monitor your apps and infrastructure' },
  { name: 'Microsoft Defender for Cloud', icon: '/azure-icons/defender-for-cloud.svg', description: 'Secure your apps and infrastructure' },
  { name: 'Cost Management', icon: '/azure-icons/cost-management.svg', description: 'Analyze and optimize your cloud spend for free' },
];

const usefulLinks: UsefulLink[] = [
  { label: 'Technical Documentation', external: true },
  { label: 'Azure Services', external: true },
  { label: 'Recent Azure Updates', external: true },
  { label: 'Azure Migration Tools' },
  { label: 'Find an Azure expert' },
  { label: 'Quickstart Center' },
];

// ─── Styles ─────────────────────────────────────────────────────
const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    paddingTop: '24px',
    paddingRight: '40px',
    paddingBottom: '40px',
    paddingLeft: '40px',
  },
  contentInner: {
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
    width: '100%',
  },
  section: {
    marginBottom: '32px',
  },
  sectionHeading: {
    fontSize: '16px',
    fontWeight: 600,
    color: tokens.colorNeutralForeground1,
    marginBottom: '16px',
    marginTop: '0',
  },

  // Azure services grid
  servicesGrid: {
    display: 'flex',
    alignItems: 'flex-start',
  },
  serviceItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '90px',
    paddingTop: '8px',
    paddingRight: '4px',
    paddingBottom: '8px',
    paddingLeft: '4px',
    cursor: 'pointer',
    textDecoration: 'none',
    borderRadius: tokens.borderRadiusMedium,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  serviceIcon: {
    width: '48px',
    height: '48px',
    marginBottom: '8px',
  },
  serviceLabel: {
    fontSize: '12px',
    color: tokens.colorBrandForegroundLink,
    textAlign: 'center' as const,
    lineHeight: '16px',
  },
  moreServicesItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '90px',
    paddingTop: '8px',
    paddingRight: '4px',
    paddingBottom: '8px',
    paddingLeft: '4px',
    cursor: 'pointer',
    textDecoration: 'none',
    borderRadius: tokens.borderRadiusMedium,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  moreServicesArrow: {
    width: '48px',
    height: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px',
    color: tokens.colorBrandForegroundLink,
  },

  // Resources table
  resourcesTabList: {
    marginBottom: '0px',
  },
  resourcesTable: {
    width: '100%',
    borderCollapse: 'collapse' as const,
  },
  tableHead: {
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  th: {
    textAlign: 'left' as const,
    paddingTop: '8px',
    paddingRight: '12px',
    paddingBottom: '8px',
    paddingLeft: '12px',
    fontSize: '13px',
    fontWeight: 600,
    color: tokens.colorNeutralForeground1,
  },
  thName: {
    width: '45%',
  },
  thType: {
    width: '35%',
  },
  thLastViewed: {
    width: '20%',
  },
  tr: {
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  td: {
    paddingTop: '8px',
    paddingRight: '12px',
    paddingBottom: '8px',
    paddingLeft: '12px',
    fontSize: '13px',
    color: tokens.colorNeutralForeground1,
  },
  nameCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  resourceIcon: {
    width: '16px',
    height: '16px',
    flexShrink: 0,
  },
  resourceLink: {
    color: tokens.colorBrandForegroundLink,
    textDecoration: 'none',
    fontSize: '13px',
    ':hover': {
      textDecoration: 'underline',
    },
  },
  seeAll: {
    display: 'block',
    paddingTop: '8px',
    paddingRight: '12px',
    paddingBottom: '8px',
    paddingLeft: '12px',
    fontSize: '13px',
    color: tokens.colorBrandForegroundLink,
    textDecoration: 'none',
    ':hover': {
      textDecoration: 'underline',
    },
  },

  // Navigate grid
  navigateGrid: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '48px',
  },
  navigateItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    textDecoration: 'none',
  },
  navigateIcon: {
    width: '36px',
    height: '36px',
  },
  navigateLabel: {
    fontSize: '13px',
    color: tokens.colorNeutralForeground1,
  },

  // Tools grid
  toolsGrid: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '24px',
  },
  toolItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    flex: 1,
    cursor: 'pointer',
    textDecoration: 'none',
    paddingTop: '4px',
    paddingRight: '4px',
    paddingBottom: '4px',
    paddingLeft: '4px',
    borderRadius: tokens.borderRadiusMedium,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  toolIcon: {
    width: '36px',
    height: '36px',
    flexShrink: 0,
  },
  toolInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  toolName: {
    fontSize: '13px',
    color: tokens.colorBrandForegroundLink,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  toolDescription: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    lineHeight: '16px',
  },

  // Bottom section
  bottomSection: {
    display: 'flex',
    gap: '80px',
    marginBottom: '32px',
  },
  bottomColumn: {
    flex: 1,
  },
  bottomHeading: {
    fontSize: '16px',
    fontWeight: 600,
    color: tokens.colorNeutralForeground1,
    marginBottom: '16px',
    marginTop: '0',
  },
  linksList: {
    listStyle: 'none',
    padding: '0px',
    margin: '0px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  linkItem: {
    fontSize: '13px',
    color: tokens.colorBrandForegroundLink,
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    cursor: 'pointer',
    ':hover': {
      textDecoration: 'underline',
    },
  },
  appBadges: {
    display: 'flex',
    gap: '12px',
  },
  appBadge: {
    height: '40px',
    cursor: 'pointer',
  },
});

// ─── Component ──────────────────────────────────────────────────
const AzureHome: React.FC = () => {
  const styles = useStyles();
  const [activeTab, setActiveTab] = useState<string>('recent');

  const currentResources = activeTab === 'recent' ? recentResources : favoriteResources;

  return (
    <div className={styles.root}>
      <AzureGlobalHeader
        portalName="Microsoft Azure"
        userEmail="user@microsoft.com"
        organization="MICROSOFT (MICROSOFT.ONMICROSOFT.COM)"
        userName="Azure User"
        searchPlaceholder="Search resources, services, and docs (G+/)"
      />

      <div className={styles.content}>
       <div className={styles.contentInner}>
        {/* ── Azure services ── */}
        <div className={styles.section}>
          <h3 className={styles.sectionHeading}>Azure services</h3>
          <div className={styles.servicesGrid}>
            {azureServices.map((svc) => (
              <a key={svc.name} className={styles.serviceItem} href={svc.href}>
                <img src={svc.icon} alt={svc.name} className={styles.serviceIcon} />
                <span className={styles.serviceLabel}>{svc.name}</span>
              </a>
            ))}
            <a className={styles.moreServicesItem} href="#allservices">
              <div className={styles.moreServicesArrow}>
                <ArrowRight24Regular />
              </div>
              <span className={styles.serviceLabel}>More services</span>
            </a>
          </div>
        </div>

        {/* ── Resources ── */}
        <div className={styles.section}>
          <h3 className={styles.sectionHeading}>Resources</h3>
          <TabList
            selectedValue={activeTab}
            onTabSelect={(_, data) => setActiveTab(data.value as string)}
            className={styles.resourcesTabList}
          >
            <Tab value="recent">Recent</Tab>
            <Tab value="favorite">Favorite</Tab>
          </TabList>
          <table className={styles.resourcesTable}>
            <thead className={styles.tableHead}>
              <tr>
                <th className={mergeClasses(styles.th, styles.thName)}>Name</th>
                <th className={mergeClasses(styles.th, styles.thType)}>Type</th>
                <th className={mergeClasses(styles.th, styles.thLastViewed)}>Last Viewed</th>
              </tr>
            </thead>
            <tbody>
              {currentResources.map((r) => (
                <tr key={r.name} className={styles.tr}>
                  <td className={styles.td}>
                    <div className={styles.nameCell}>
                      <img src={r.typeIcon} alt="" className={styles.resourceIcon} />
                      <a href="#" className={styles.resourceLink}>{r.name}</a>
                    </div>
                  </td>
                  <td className={styles.td}>{r.type}</td>
                  <td className={styles.td}>{r.lastViewed}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <a href="#" className={styles.seeAll}>See all</a>
        </div>

        {/* ── Navigate ── */}
        <div className={styles.section}>
          <h3 className={styles.sectionHeading}>Navigate</h3>
          <div className={styles.navigateGrid}>
            {navigateItems.map((item) => (
              <a key={item.name} className={styles.navigateItem} href="#">
                <img src={item.icon} alt={item.name} className={styles.navigateIcon} />
                <span className={styles.navigateLabel}>{item.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* ── Tools ── */}
        <div className={styles.section}>
          <h3 className={styles.sectionHeading}>Tools</h3>
          <div className={styles.toolsGrid}>
            {toolItems.map((tool) => (
              <a key={tool.name} className={styles.toolItem} href="#">
                <img src={tool.icon} alt={tool.name} className={styles.toolIcon} />
                <div className={styles.toolInfo}>
                  <span className={styles.toolName}>
                    {tool.name}
                    {tool.external && <Open16Regular />}
                  </span>
                  <span className={styles.toolDescription}>{tool.description}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ── Bottom section ── */}
        <div className={styles.bottomSection}>
          <div className={styles.bottomColumn}>
            <h3 className={styles.bottomHeading}>Useful links</h3>
            <ul className={styles.linksList}>
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <a href="#" className={styles.linkItem}>
                    {link.label}
                    {link.external && <Open16Regular />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.bottomColumn}>
            <h3 className={styles.bottomHeading}>Azure mobile app</h3>
            <div className={styles.appBadges}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                alt="Download on the App Store"
                className={styles.appBadge}
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className={styles.appBadge}
              />
            </div>
          </div>
        </div>
       </div>
      </div>
    </div>
  );
};

export default AzureHome;
