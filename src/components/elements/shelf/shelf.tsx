//--------------------------------
// © Ada Maynek 2026
// This software is released under the MIT License.
//--------------------------------
import Link from 'next/link'
import { item, group, getIndexSitePath, getShelfData } from '@/libs/util'
import LoadError from '@/components/elements/loading/load-error'

export default async function Shelf() {
  const data = await getShelfData();
  let id:string;

  if (!data) {
    return ( <LoadError /> );
  } else {
    return (
      <>
        <ul className="mb-8">
          {data.groups.map(({id, caption, items}:group) => (
            <li key={id} className="my-4">
              <span className="font-bold sm:text-lg">{caption}</span>
              <ul className="my-2 font-normal">
                {items?.map(({id, title}:item) => (
                  <li 
                    key={id}
                    className={`
                      text-sky-600 no-underline leading-loose
                      hover:text-red-600 hover:underline
                    `}
                  >
                    <Link href={getIndexSitePath(id)} scroll={false}>{title}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </>
    );
  }
} 