import { MetadataRoute } from 'next';
import { execSync } from 'child_process';
import path from 'path';

const cache = new Map<string, Date | undefined>();

function getFileLastModified(routePath: string): Date | undefined {
    const filePath = path.join(process.cwd(), 'src', 'app', routePath === '' ? 'page.tsx' : `${routePath}/page.tsx`);
    
    if (cache.has(filePath)) {
        return cache.get(filePath);
    }

    try {
        const stdout = execSync(`git log -1 --format=%cI -- "${filePath}"`, { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'ignore'] });
        const dateStr = stdout.trim();
        
        if (dateStr) {
            const date = new Date(dateStr);
            cache.set(filePath, date);
            return date;
        }
    } catch (error) {
        // Ignore errors (e.g. git not available, or file not in git)
    }

    cache.set(filePath, undefined);
    return undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://earengineering.co.za';

    return [
        { url: `${baseUrl}/gate-motors`, changeFrequency: "monthly", priority: 0.8 },
        { url: `${baseUrl}/areas/brackenfell`, changeFrequency: "yearly", priority: 0.7 },
        { url: `${baseUrl}/areas/kraaifontein`, changeFrequency: "yearly", priority: 0.7 },
        { url: `${baseUrl}/areas/worcester`, changeFrequency: "yearly", priority: 0.7 },
        { url: `${baseUrl}/areas/wellington`, changeFrequency: "yearly", priority: 0.7 },
        { url: `${baseUrl}/areas/helderberg`, changeFrequency: "yearly", priority: 0.7 },
        { url: `${baseUrl}/emergency-electrician`, changeFrequency: "monthly", priority: 0.8 },
        { url: `${baseUrl}/areas/bellville`, changeFrequency: "yearly", priority: 0.7 },
        {
            url: baseUrl,
            lastModified: getFileLastModified(''),
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: getFileLastModified('contact'),
            changeFrequency: 'yearly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/areas`,
            lastModified: getFileLastModified('areas'),
            changeFrequency: 'yearly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/areas/cape-town`,
            lastModified: getFileLastModified('areas/cape-town'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/areas/durbanville`,
            lastModified: getFileLastModified('areas/durbanville'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/areas/franschhoek`,
            lastModified: getFileLastModified('areas/franschhoek'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/areas/gordons-bay`,
            lastModified: getFileLastModified('areas/gordons-bay'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/areas/paarl`,
            lastModified: getFileLastModified('areas/paarl'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/areas/somerset-west`,
            lastModified: getFileLastModified('areas/somerset-west'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/areas/stellenbosch`,
            lastModified: getFileLastModified('areas/stellenbosch'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/areas/strand`,
            lastModified: getFileLastModified('areas/strand'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/services`,
            lastModified: getFileLastModified('services'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/ac-installation`,
            lastModified: getFileLastModified('ac-installation'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/electrical-services`,
            lastModified: getFileLastModified('electrical-services'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/coc`,
            lastModified: getFileLastModified('coc'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/db-board-upgrades-and-repairs`,
            lastModified: getFileLastModified('db-board-upgrades-and-repairs'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/generator-installation`,
            lastModified: getFileLastModified('generator-installation'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/solar`,
            lastModified: getFileLastModified('solar'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/battery-storage`,
            lastModified: getFileLastModified('battery-storage'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/inverter-installation`,
            lastModified: getFileLastModified('inverter-installation'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/off-grid-solar`,
            lastModified: getFileLastModified('off-grid-solar'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/solar-installation`,
            lastModified: getFileLastModified('solar-installation'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/solar-repair-maintenance`,
            lastModified: getFileLastModified('solar-repair-maintenance'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/solar-geyser`,
            lastModified: getFileLastModified('solar-geyser'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/heat-pump-installation`,
            lastModified: getFileLastModified('heat-pump-installation'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/ac-repair`,
            lastModified: getFileLastModified('ac-repair'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/commercial-air-conditioning`,
            lastModified: getFileLastModified('commercial-air-conditioning'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
    ];
}
