import { Typography, Button, Space, Divider } from 'antd';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { DownloadOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

export default function ConcludedScreen({ uid, onChangeAnswers }) {
    const { t } = useTranslation();
    const contentRef = useRef();

    const reactToPrint = useReactToPrint({
        contentRef,
    });

    const paragraphs = t('consent.paragraphs', {
        returnObjects: true,
    });

    return (
        <>
            {/* Conteúdo normal da tela */}
            <Title>{t('thankyou.title')}</Title>

            <Paragraph>{t('thankyou.text')}</Paragraph>

            <Paragraph>
                <strong>{t('thankyou.uidTitle')}</strong>
                <br />
                <code>{uid}</code>
            </Paragraph>

            <Paragraph>{t('thankyou.uidDescription')}</Paragraph>

            <Paragraph>{t('thankyou.removal')}</Paragraph>

            <Space direction="vertical" style={{ width: '100%' }}>
                <Button block onClick={onChangeAnswers}>
                    {t('thankyou.change')}
                </Button>

                <Button
                    icon={<DownloadOutlined />}
                    onClick={reactToPrint}
                >
                    {t('download_rsc')}
                </Button>
            </Space>

            {/* Documento usado exclusivamente para impressão */}
            <div style={{ display: 'none' }}>
                <div ref={contentRef} className="rsc-print">

                    <Title className="rsc-title">
                        {t('consent.title')}
                    </Title>

                    {paragraphs.map((p, idx) => (
                        <Paragraph
                            key={idx}
                            className="rsc-paragraph"
                        >
                            <span
                                dangerouslySetInnerHTML={{
                                    __html: p,
                                }}
                            />
                        </Paragraph>
                    ))}

                    <Divider />

                    <Paragraph className="rsc-paragraph">
                        <strong>{t('thankyou.uidTitle')}</strong>
                        <br />
                        <code>{uid}</code>
                    </Paragraph>

                    <Paragraph className="rsc-paragraph">
                        {t('thankyou.uidDescription')}
                    </Paragraph>

                    <Paragraph className="rsc-paragraph">
                        {t('thankyou.removal', { uid })}
                    </Paragraph>

                </div>
            </div>
        </>
    );
}