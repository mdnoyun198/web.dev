import Image from "next/image"

function ImagesView() {

    const post = [
        {
            title: 'Lorem ipsum dolor sit amet consectetur.',
            description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorum debitis provident laboriosam expedita magni?',
            images: [

            ]
        }
    ]


    return (<>

        <div>

            <div>
                <h1>Lorem ipsum dolor sit amet consectetur.</h1>
                <p className="text-sm">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorum debitis provident laboriosam expedita magni delectus vitae quidem. Numquam inventore, a quisquam ullam, quis exercitationem doloribus nobis reiciendis hic molestias eveniet?</p>
            </div>

            <div className="aspect-square max-h-80 relative">
                <Image
                    src='/images/1-1/1.webp'
                    alt="1/1"
                    fill
                    className="object-cover rounded-xl"
                />
            </div>


        </div>

        <div>

            <div>
                <h1>Lorem ipsum dolor sit amet consectetur.</h1>
                <p className="text-sm">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorum debitis provident laboriosam expedita magni delectus vitae quidem. Numquam inventore, a quisquam ullam, quis exercitationem doloribus nobis reiciendis hic molestias eveniet?</p>
            </div>

            <div className="aspect-video w-full  max-h-80 relative">
                <Image
                    src='/images/1-1/1.webp'
                    alt="1/1"
                    fill
                    className="object-cover rounded-xl"
                />
            </div>


        </div>

        <div>

            <div>
                <h1>Lorem ipsum dolor sit amet consectetur.</h1>
                <p className="text-sm">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorum debitis provident laboriosam expedita magni delectus vitae quidem. Numquam inventore, a quisquam ullam, quis exercitationem doloribus nobis reiciendis hic molestias eveniet?</p>
            </div>

            <div className="aspect-3/4  max-h-80 relative">
                <Image
                    src='/images/1-1/1.webp'
                    alt="1/1"
                    fill
                    className="object-cover rounded-xl"
                />
            </div>


        </div>
    </>)
}

export default ImagesView
